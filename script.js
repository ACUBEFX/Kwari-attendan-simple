
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// SUPABASE CONNECTION
const SUPABASE_URL = 'https://vlfwttalkpguqepnfmbh.supabase.co';

// Paste your Supabase publishable key between the quotes.
const SUPABASE_KEY = 'sb_publishable_NSANv2KZWP7GUsiQwD1TXw_H-z4Ypwt';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const form = document.getElementById('attendanceForm');
const button = document.getElementById('submitButton');
const message = document.getElementById('message');

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

function getLocalDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = document.getElementById('fullname').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!name || !phone) {
    showMessage('Please complete both fields.', 'error');
    return;
  }

  button.disabled = true;
  button.textContent = 'Submitting...';
  message.className = '';

  try {
    const now = new Date();

    const { error } = await supabase
      .from('attendance')
      .insert({
        Full_name: name,
        Phone_number: phone,
        Date: getLocalDate(),
        Time: now.toTimeString().slice(0, 8)
      });

    if (error) {
      throw error;
    }

    showMessage(
      'Attendance recorded successfully. Thank you for volunteering!',
      'success'
    );

    form.reset();

  } catch (error) {
    console.error('Attendance error:', error);

    showMessage(
      'Unable to record attendance. Please try again.',
      'error'
    );

  } finally {
    button.disabled = false;
    button.textContent = 'Submit Attendance';
  }
});
