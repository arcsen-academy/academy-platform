'use client';

import { useState, type FormEvent } from 'react';

export const Default = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setStatus('Form validated successfully. Message not sent.');
  };

  return (
    <section className="mx-auto max-w-xl px-4 py-10">
      <h2 className="mb-6 text-2xl font-bold">Contact Us</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="contact-name" className="block mb-1">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            className="w-full rounded border p-3"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block mb-1">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            className="w-full rounded border p-3"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block mb-1">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            className="w-full rounded border p-3"
          />
        </div>

        <button
          type="submit"
          className="rounded bg-blue-700 px-6 py-3 text-white"
        >
          Submit
        </button>

        {status && (
          <p role="status" className="text-sm">
            {status}
          </p>
        )}
      </form>
    </section>
  );
};