export const authContent = {
  hero: {
    title: "Welcome to Movie Explorer",
    description:
      "Sign in to save favorites and build your watch list or create a new account to get started.",
  },
  tabsLabel: "Authentication mode",
  tabs: {
    signIn: "Sign in",
    signUp: "Create account",
  },
  form: {
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    passwordLabel: "Password",
    passwordPlaceholder: "Your password",
    confirmPasswordLabel: "Confirm password",
    confirmPasswordPlaceholder: "Repeat your password",
  },
  submit: {
    signIn: "Sign in",
    signUp: "Create account",
  },
  success: {
    signIn: (email: string) => `Signed in as ${email} (demo only).`,
    signUp: (name: string) => `Welcome, ${name}! Your account is ready.`,
  },
  /*demoNote: "Demo only — no real authentication happens.",*/
} as const;
