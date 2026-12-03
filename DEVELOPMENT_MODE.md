# Simple Development Mode Setup

Super simple way to disable production login and access the admin dashboard directly for testing.

## Quick Setup (3 steps)

1. **Configure `.env` file**:
   ```env
   VITE_API_URL = "https://localhost:3000/api"
   VITE_BYPASS_AUTH = "true"
   VITE_DEV_EMAIL = "admin@test.com"
   VITE_DEV_PASSWORD = "admin123"
   ```

2. **Start the application**:
   ```bash
   npm run dev
   ```

3. **Login**: Use the email and password from your `.env` file

## How It Works

When `VITE_BYPASS_AUTH="true"`:

- **Login page**: Shows development login with your configured credentials
- **Authentication**: Validates against your `.env` email/password
- **Session**: Never expires in development mode
- **Direct access**: Root route redirects to admin dashboard if bypass is enabled

## Environment Variables

- `VITE_BYPASS_AUTH` - Set to `"true"` to enable, `"false"` for production
- `VITE_DEV_EMAIL` - Your development login email
- `VITE_DEV_PASSWORD` - Your development login password

## Examples

### Custom Credentials
```env
VITE_BYPASS_AUTH = "true"
VITE_DEV_EMAIL = "myemail@company.com"
VITE_DEV_PASSWORD = "mypassword123"
```

### Production Mode
```env
VITE_BYPASS_AUTH = "false"
```

## Switching Back to Production

Just change one line in `.env`:
```env
VITE_BYPASS_AUTH = "false"
```

Then restart: `npm run dev`

## Files Modified

### New Files
- `src/pages/auth/dev-login/dev-login.tsx` - Simple development login component
- `DEVELOPMENT_MODE.md` - This documentation

### Modified Files
- `.env` - Added simple development environment variables
- `src/services/auth.service.ts` - Added simple bypass logic
- `src/routes/routes.tsx` - Added development routes

## Troubleshooting

### Issue: Still seeing login page
- Check that `VITE_BYPASS_AUTH="true"` in your `.env` file
- Restart the development server after changing environment variables

### Issue: Invalid credentials
- Check that your email/password match your `.env` file
- Use the "Use .env Credentials" button to auto-fill

### Issue: Can't access admin dashboard
- Make sure you're using the correct credentials from `.env`
- Check browser console for errors

## Security Note

⚠️ **Important**: Set `VITE_BYPASS_AUTH="false"` before production deployment!
