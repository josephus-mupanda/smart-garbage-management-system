import { Request, Response } from 'express';
import { AuthService } from '../auth.service';

export class EmailController {
  // GET endpoint for email verification (clicked from email)

  static async verifyEmailGet(req: Request, res: Response) {
    const { token } = req.query;

    if (!token || typeof token !== 'string') {
      return res.status(400).send(`
        <html>
          <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
            <h2>Invalid Verification Link</h2>
            <p>The verification link is invalid or has expired.</p>
            <a href="/login">Go to Login</a>
          </body>
        </html>
      `);
    }

    try {
      await AuthService.verifyEmail(token);

      return res.send(`
        <html>
          <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
            <h2>🎉 Email Verified Successfully!</h2>
            <p>Your email has been verified. You can now log in to your account.</p>
            <a href="/login" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">
              Go to Login
            </a>
          </body>
        </html>
      `);
    } catch (error) {
      return res.status(400).send(`
        <html>
          <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
            <h2>Verification Failed</h2>
            <p>${error instanceof Error ? error.message : 'The verification link is invalid or has expired.'}</p>
            <a href="/login">Go to Login</a>
          </body>
        </html>
      `);
    }
  }

  // GET endpoint for password reset form (clicked from email)

  static async resetPasswordForm(req: Request, res: Response) {
    const { token } = req.query;

    if (!token || typeof token !== 'string') {
      return res.status(400).send(`
        <html>
          <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
            <h2>Invalid Reset Link</h2>
            <p>The password reset link is invalid or has expired.</p>
            <a href="/forgot-password">Request New Reset Link</a>
          </body>
        </html>
      `);
    }

    return res.send(`
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 400px; margin: 50px auto; padding: 20px;">
          <h2>Reset Your Password</h2>
          <form id="resetForm" style="margin-top: 20px;">
            <input type="hidden" id="token" value="${token}">
            
            <div style="margin-bottom: 15px;">
              <label for="password" style="display: block; margin-bottom: 5px;">New Password:</label>
              <input type="password" id="password" required 
                     style="width: 100%; padding: 8px; box-sizing: border-box; border: 1px solid #ccc; border-radius: 4px;">
            </div>
            
            <div style="margin-bottom: 20px;">
              <label for="confirmPassword" style="display: block; margin-bottom: 5px;">Confirm Password:</label>
              <input type="password" id="confirmPassword" required 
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
              
              const token = document.getElementById('token').value;
              const password = document.getElementById('password').value;
              const confirmPassword = document.getElementById('confirmPassword').value;
              const messageEl = document.getElementById('message');
              
              if (password !== confirmPassword) {
                messageEl.style.color = 'red';
                messageEl.textContent = 'Passwords do not match';
                messageEl.style.display = 'block';
                return;
              }
              
              if (password.length < 6) {
                messageEl.style.color = 'red';
                messageEl.textContent = 'Password must be at least 6 characters';
                messageEl.style.display = 'block';
                return;
              }
              
              try {
                const response = await fetch('/api/v1/auth/reset-password', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ token, newPassword: password })
                });
                
                const data = await response.json();
                
                if (response.ok) {
                  messageEl.style.color = 'green';
                  messageEl.innerHTML = '<h3>✅ Password Reset Successful!</h3><p>You can now log in with your new password.</p><a href="/login">Go to Login</a>';
                  document.getElementById('resetForm').style.display = 'none';
                } else {
                  messageEl.style.color = 'red';
                  messageEl.textContent = data.message || 'Reset failed';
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
