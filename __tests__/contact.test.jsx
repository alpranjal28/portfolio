import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ContactPage from '@/app/contact/page';
import emailjs from '@emailjs/browser';

// Mock the emailjs module
jest.mock('@emailjs/browser', () => ({
  sendForm: jest.fn()
}));

// Mock the react-toastify
jest.mock('react-toastify', () => ({
  toast: jest.fn()
}));

// Mock clipboard API
Object.defineProperty(navigator, 'clipboard', {
  value: {
    writeText: jest.fn()
  }
});

// Mock environment variables
process.env.NEXT_PUBLIC_SERVICE_EMAIL_ID = 'test-service-id';
process.env.NEXT_PUBLIC_TEMPLATE_ID = 'test-template-id';
process.env.NEXT_PUBLIC_PUBLIC_KEY = 'test-public-key';

const fillAndSubmit = () => {
  fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Test message' } });
  fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: 'test@example.com' } });
  fireEvent.click(screen.getByRole('button', { name: /send message/i }));
};

describe('ContactPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    navigator.clipboard.writeText.mockResolvedValue(undefined);
  });

  it('renders a single labelled form', () => {
    render(<ContactPage />);

    expect(screen.getByText('Get in touch')).toBeInTheDocument();
    expect(screen.getAllByRole('textbox', { name: /message/i })).toHaveLength(1);
    expect(screen.getByLabelText(/^email$/i)).toBeRequired();
    expect(screen.getByLabelText(/message/i)).toBeRequired();
    expect(screen.getByLabelText(/name/i)).not.toBeRequired();
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
  });

  it('sends the form the user filled in and shows success', async () => {
    emailjs.sendForm.mockResolvedValueOnce({ text: 'Success' });

    render(<ContactPage />);
    fillAndSubmit();

    const form = screen.getByLabelText(/message/i).closest('form');
    expect(emailjs.sendForm).toHaveBeenCalledWith(
      'test-service-id',
      'test-template-id',
      form,
      { publicKey: 'test-public-key' }
    );

    // The form is replaced by a thank-you card
    expect(await screen.findByText("Thanks!")).toBeInTheDocument();
    expect(screen.queryByLabelText(/message/i)).not.toBeInTheDocument();
  });

  it('disables the button while sending to prevent double submits', async () => {
    let resolve;
    emailjs.sendForm.mockReturnValueOnce(new Promise((r) => { resolve = r; }));

    render(<ContactPage />);
    fillAndSubmit();

    const button = await screen.findByRole('button', { name: /sending/i });
    expect(button).toBeDisabled();
    fireEvent.submit(button.closest('form'));
    expect(emailjs.sendForm).toHaveBeenCalledTimes(1);

    resolve({ text: 'Success' });
    expect(await screen.findByText("Thanks!")).toBeInTheDocument();
  });

  it('shows an error when sending fails', async () => {
    emailjs.sendForm.mockRejectedValueOnce(new Error('Failed to send email'));

    render(<ContactPage />);
    fillAndSubmit();

    expect(await screen.findByText(/Something went wrong/i)).toBeInTheDocument();
  });

  it('does not send when the honeypot is filled', async () => {
    const { container } = render(<ContactPage />);
    fireEvent.change(container.querySelector('input[name="website"]'), { target: { value: 'spam' } });
    fillAndSubmit();

    expect(await screen.findByText("Thanks!")).toBeInTheDocument();
    expect(emailjs.sendForm).not.toHaveBeenCalled();
  });

  it('copies email to clipboard when the email button is clicked', async () => {
    const { toast } = require('react-toastify');

    render(<ContactPage />);
    fireEvent.click(screen.getByRole('button', { name: /alpranjal28@gmail\.com/i }));

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('alpranjal28@gmail.com');
    await waitFor(() => expect(toast).toHaveBeenCalledWith('Email copied to clipboard!'));
  });

  it('tells the user when copying fails', async () => {
    const { toast } = require('react-toastify');
    navigator.clipboard.writeText.mockRejectedValueOnce(new Error('denied'));

    render(<ContactPage />);
    fireEvent.click(screen.getByRole('button', { name: /alpranjal28@gmail\.com/i }));

    await waitFor(() => expect(toast).toHaveBeenCalledWith(expect.stringMatching(/couldn't copy/i)));
  });

  it('sends the chosen topic, defaulting to General', async () => {
    emailjs.sendForm.mockResolvedValue({ text: 'Success' });
    render(<ContactPage />);

    const form = screen.getByLabelText(/message/i).closest('form');
    expect(form.elements.namedItem('topic')).toHaveValue('General');

    const chip = screen.getByRole('button', { name: /job opportunity/i });
    fireEvent.click(chip);
    expect(chip).toHaveAttribute('aria-pressed', 'true');
    expect(form.elements.namedItem('topic')).toHaveValue('Job opportunity');

    // Clicking again clears it
    fireEvent.click(chip);
    expect(chip).toHaveAttribute('aria-pressed', 'false');
    expect(form.elements.namedItem('topic')).toHaveValue('General');
  });

  it('thanks the sender by name and can start over', async () => {
    emailjs.sendForm.mockResolvedValueOnce({ text: 'Success' });
    render(<ContactPage />);

    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Alex' } });
    fireEvent.click(screen.getByRole('button', { name: /freelance project/i }));
    fillAndSubmit();

    expect(await screen.findByText('Thanks, Alex!')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /see my work/i })).toHaveAttribute('href', '/portfolio');

    fireEvent.click(screen.getByRole('button', { name: /send another/i }));
    expect(await screen.findByLabelText(/message/i)).toHaveValue('');
    expect(screen.getByRole('button', { name: /freelance project/i })).toHaveAttribute('aria-pressed', 'false');
  });

  it('shows my local time in India', async () => {
    render(<ContactPage />);
    expect(await screen.findByText(/for me in/i)).toHaveTextContent(/It's \d{1,2}:\d{2} (am|pm) for me in India/i);
  });
});
