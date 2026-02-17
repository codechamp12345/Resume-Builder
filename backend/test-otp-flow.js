import dotenv from 'dotenv';
import { sendOTPEmail } from './config/email.js';

dotenv.config();

console.log('🧪 Testing OTP Email Flow...\n');

// Test email
const testEmail = 'rautnayan73@gmail.com';
const testOTP = '123456';

console.log('📧 Sending OTP to:', testEmail);
console.log('🔢 OTP Code:', testOTP);
console.log('');

sendOTPEmail(testEmail, testOTP)
  .then((result) => {
    console.log('\n✅ OTP Email sent successfully!');
    console.log('📬 Check your inbox:', testEmail);
    console.log('🔢 OTP Code:', testOTP);
    console.log('📧 Message ID:', result.messageId);
    console.log('\n🎉 OTP email flow is working!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.log('\n❌ Failed to send OTP email');
    console.log('Error:', error.message);
    console.log('\n💡 But the OTP is shown above, so the app still works!\n');
    process.exit(1);
  });
