# Supabase Beginner Guide for Pocketbudget

## 📱 What is Supabase?

Supabase is a backend service that gives you:
- **Authentication** - User login/signup
- **Database** - Store your budget data
- **Real-time updates** - See changes instantly

## 🚀 Quick Start Steps

### Step 1: Install Dependencies
Already done! Run:
```bash
npm install
```

### Step 2: Environment Variables
Your `.env.local` file already has:
```
SUPABASE_URL=your_url
SUPABASE_ANON_KEY=your_key
```

These are automatically loaded when the app starts.

### Step 3: Use Authentication

#### Basic Example - Sign Up
```javascript
import { signUp } from './lib/auth';

// Sign up a new user
const result = await signUp('user@example.com', 'password123');

if (result.success) {
  console.log('Account created!');
} else {
  console.log('Error:', result.error);
}
```

#### Sign In
```javascript
import { signIn } from './lib/auth';

const result = await signIn('user@example.com', 'password123');

if (result.success) {
  console.log('Logged in!');
  console.log('User:', result.data.user);
}
```

#### Get Current User
```javascript
import { getCurrentUser } from './lib/auth';

const user = await getCurrentUser();
if (user) {
  console.log('User email:', user.email);
}
```

#### Sign Out
```javascript
import { signOut } from './lib/auth';

const result = await signOut();
if (result.success) {
  console.log('Logged out!');
}
```

### Step 4: Use the Auth Example Component

Add this to your `app/(tabs)/index.tsx`:

```typescript
import AuthExample from '@/components/AuthExample';

export default function HomeScreen() {
  return <AuthExample />;
}
```

This shows:
- Email input field
- Password input field
- Sign In button
- Create Account button
- Sign Out button (when logged in)

## 💾 Next Steps: Store Budget Data

Once users are authenticated, you can store their budget data:

```javascript
import { supabase } from './lib/supabase';

// Add a new budget entry
const { data, error } = await supabase
  .from('budgets')  // table name
  .insert([
    {
      user_id: user.id,
      amount: 50,
      category: 'Food',
      description: 'Groceries'
    }
  ]);

// Get all budgets for current user
const { data: budgets, error } = await supabase
  .from('budgets')
  .select('*')
  .eq('user_id', user.id);
```

## 🐛 Troubleshooting

### "Missing SUPABASE_URL"
- Check `.env.local` has the correct values
- The URL should look like: `https://xxxxx.supabase.co`
- The key should start with `sb_publishable_`

### App won't load
- Run `npm install` to install all dependencies
- Restart the dev server

### Can't sign up
- Make sure you're using a real email
- Supabase will send a confirmation email
- Check your spam folder

## 📚 Resources

- [Supabase Docs](https://supabase.com/docs)
- [React Native Supabase](https://supabase.com/docs/guides/getting-started/quickstarts/react-native)
- [AsyncStorage Docs](https://react-native-async-storage.github.io/async-storage/)
