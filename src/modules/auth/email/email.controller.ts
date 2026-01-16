import { Request, Response } from 'express';

// In EmailController or a new OTPController
export class OTPController {
  // GET endpoint for OTP email verification form
  static async verifyEmailForm(req: Request, res: Response) {
    return res.send(`
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 400px; margin: 50px auto; padding: 20px;">
          <h2>Email Verification</h2>
          <p>Enter the 6-digit code sent to your email:</p>
          
          <form id="verifyForm" style="margin-top: 20px;">
            <div style="margin-bottom: 15px;">
              <label for="userId" style="display: block; margin-bottom: 5px;">User ID:</label>
              <input type="text" id="userId" required 
                     style="width: 100%; padding: 8px; box-sizing: border-box; border: 1px solid #ccc; border-radius: 4px;">
            </div>
            
            <div style="margin-bottom: 15px;">
              <label for="otp" style="display: block; margin-bottom: 5px;">6-digit OTP:</label>
              <input type="text" id="otp" required maxlength="6" pattern="\\d{6}"
                     style="width: 100%; padding: 8px; box-sizing: border-box; border: 1px solid #ccc; border-radius: 4px; font-size: 18px; letter-spacing: 5px; text-align: center;">
            </div>
            
            <button type="submit" 
                    style="background-color: #4CAF50; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; width: 100%;">
              Verify Email
            </button>
          </form>
          
          <div id="message" style="margin-top: 20px; display: none;"></div>
          
          <script>
            document.getElementById('verifyForm').addEventListener('submit', async function(e) {
              e.preventDefault();
              
              const userId = document.getElementById('userId').value;
              const otp = document.getElementById('otp').value;
              const messageEl = document.getElementById('message');
              
              // Basic validation
              if (!userId || !otp || !/^\\d{6}$/.test(otp)) {
                messageEl.style.color = 'red';
                messageEl.textContent = 'Please enter a valid User ID and 6-digit OTP';
                messageEl.style.display = 'block';
                return;
              }
              
              try {
                const response = await fetch('/api/v1/auth/verify-email', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ token: otp, userId: userId })
                });
                
                const data = await response.json();
                
                if (response.ok) {
                  messageEl.style.color = 'green';
                  messageEl.innerHTML = '<h3>✅ Email Verified Successfully!</h3><p>You can now log in to your account.</p><a href="/login">Go to Login</a>';
                  document.getElementById('verifyForm').style.display = 'none';
                } else {
                  messageEl.style.color = 'red';
                  messageEl.textContent = data.message || 'Verification failed';
                }
              } catch (error) {
                messageEl.style.color = 'red';
                messageEl.textContent = 'An error occurred. Please try again.';
              }
              
              messageEl.style.display = 'block';
            });
          </script>
        </body>
      </html>
    `);
  }
  // GET endpoint for password reset form
  static async resetPasswordForm(req: Request, res: Response) {
    return res.send(`
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 400px; margin: 50px auto; padding: 20px;">
          <h2>Reset Password</h2>
          <p>Enter your email and the 6-digit code sent to your email:</p>
          
          <form id="resetForm" style="margin-top: 20px;">
            <div style="margin-bottom: 15px;">
              <label for="email" style="display: block; margin-bottom: 5px;">Email:</label>
              <input type="email" id="email" required 
                     style="width: 100%; padding: 8px; box-sizing: border-box; border: 1px solid #ccc; border-radius: 4px;">
            </div>
            
            <div style="margin-bottom: 15px;">
              <label for="otp" style="display: block; margin-bottom: 5px;">6-digit OTP:</label>
              <input type="text" id="otp" required maxlength="6" pattern="\\d{6}"
                     style="width: 100%; padding: 8px; box-sizing: border-box; border: 1px solid #ccc; border-radius: 4px; font-size: 18px; letter-spacing: 5px; text-align: center;">
            </div>
            
            <div style="margin-bottom: 15px;">
              <label for="newPassword" style="display: block; margin-bottom: 5px;">New Password:</label>
              <input type="password" id="newPassword" required minlength="6"
                     style="width: 100%; padding: 8px; box-sizing: border-box; border: 1px solid #ccc; border-radius: 4px;">
            </div>
            
            <button type="submit" 
                    style="background-color: #2196F3; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; width: 100%;">
              Reset Password
            </button>
          </form>
          
          <div id="message" style="margin-top: 20px; display: none;"></div>
          
          <script>
            document.getElementById('resetForm').addEventListener('submit', async function(e) {
              e.preventDefault();
              
              const email = document.getElementById('email').value;
              const otp = document.getElementById('otp').value;
              const newPassword = document.getElementById('newPassword').value;
              const messageEl = document.getElementById('message');
              
              // Basic validation
              if (!email || !otp || !/^\\d{6}$/.test(otp) || !newPassword || newPassword.length < 6) {
                messageEl.style.color = 'red';
                messageEl.textContent = 'Please fill all fields correctly (password min 6 chars, OTP must be 6 digits)';
                messageEl.style.display = 'block';
                return;
              }
              
              try {
                const response = await fetch('/api/v1/auth/reset-password', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ 
                    email: email, 
                    token: otp, 
                    newPassword: newPassword 
                  })
                });
                
                const data = await response.json();
                
                if (response.ok) {
                  messageEl.style.color = 'green';
                  messageEl.innerHTML = '<h3>✅ Password Reset Successful!</h3><p>You can now log in with your new password.</p><a href="/login">Go to Login</a>';
                  document.getElementById('resetForm').style.display = 'none';
                } else {
                  messageEl.style.color = 'red';
                  messageEl.textContent = data.message || 'Password reset failed';
                }
              } catch (error) {
                messageEl.style.color = 'red';
                messageEl.textContent = 'An error occurred. Please try again.';
              }
              
              messageEl.style.display = 'block';
            });
          </script>
        </body>
      </html>
    `);
  }
}
