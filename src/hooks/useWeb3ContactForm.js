import { useState } from 'react';
import { useForm } from 'react-hook-form';
import useWeb3Forms from '@web3forms/react';

/**
 * Reusable Web3Forms React hook for contact and estimate forms.
 *
 * Follows the official @web3forms/react + react-hook-form integration pattern:
 * - Reads VITE_WEB3FORMS_ACCESS_KEY (or PUBLIC_ACCESS_KEY) from environment
 * - Tracks isSubmitting, isSuccess, isSubmitSuccessful, message, errorMessage
 * - Preserves lastSubmittedData so success states can greet the user after reset()
 * - Handles both Web3Forms API errors and network failures gracefully
 */
export function useWeb3ContactForm({
  accessKey,
  fromName = 'AeroDome Roofing Calgary',
  subject = 'New Contact Inquiry — AeroDome Roofing Website',
  settings = {},
  defaultValues = {},
  onSuccess,
  onError,
} = {}) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    control,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    mode: 'onTouched',
    defaultValues,
  });

  const [isSuccess, setIsSuccess] = useState(false);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [lastSubmittedData, setLastSubmittedData] = useState({});

  // Read access key from Vite environment variables
  const resolvedKey =
    accessKey ||
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
    import.meta.env.PUBLIC_ACCESS_KEY ||
    '';

  const { submit } = useWeb3Forms({
    access_key: resolvedKey,
    settings: {
      from_name: fromName,
      subject,
      ...settings,
    },
    onSuccess: (msg, data) => {
      setIsSuccess(true);
      setMessage(msg || 'Thank you! Your message has been sent successfully.');
      setErrorMessage('');
      reset();
      if (onSuccess) onSuccess(msg, data);
    },
    onError: (msg, data) => {
      setIsSuccess(false);
      const errMsg =
        msg || 'Something went wrong. Please check your information and try again.';
      setErrorMessage(errMsg);
      if (onError) onError(errMsg, data);
    },
  });

  const handleWeb3Submit = async (formValues) => {
    setErrorMessage('');

    if (!resolvedKey || resolvedKey === 'YOUR_ACCESS_KEY_HERE') {
      const missingKeyMsg =
        'Form submission is not configured yet. Please set VITE_WEB3FORMS_ACCESS_KEY or call +1 333 456789.';
      setIsSuccess(false);
      setErrorMessage(missingKeyMsg);
      if (onError) onError(missingKeyMsg, null);
      return;
    }

    setLastSubmittedData(formValues);

    try {
      await submit(formValues);
    } catch (err) {
      const netMsg =
        err?.message || 'Unable to send your request right now. Please try again or call +1 333 456789.';
      setIsSuccess(false);
      setErrorMessage(netMsg);
      if (onError) onError(netMsg, err);
    }
  };

  const resetForm = () => {
    setIsSuccess(false);
    setMessage('');
    setErrorMessage('');
    setLastSubmittedData({});
    reset();
  };

  return {
    register,
    handleSubmit,
    onSubmit: handleSubmit(handleWeb3Submit),
    reset: resetForm,
    watch,
    setValue,
    control,
    errors,
    isSubmitting,
    isSubmitSuccessful,
    isSuccess,
    message,
    errorMessage,
    lastSubmittedData,
    setErrorMessage,
  };
}

export default useWeb3ContactForm;
