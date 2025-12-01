import emailjs from '@emailjs/browser';

// Replace with your EmailJS credentials
const EMAILJS_SERVICE_ID = 'service_rh7r6od';
const EMAILJS_TEMPLATE_ID = 'template_02td4a8';
const EMAILJS_PUBLIC_KEY = 'cBDdpAN4JiQONoH9b';

export interface VisitorData {
  name: string;
  userAgent: string;
  timestamp: string;
}

export const sendVisitorEmail = async (data: VisitorData): Promise<boolean> => {
  try {
    const templateParams = {
      visitor_name: data.name,
      timestamp: data.timestamp,
      user_agent: data.userAgent,
    };

    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );

    return true;
  } catch (error) {
    console.error('Email send failed:', error);
    return false;
  }
};
