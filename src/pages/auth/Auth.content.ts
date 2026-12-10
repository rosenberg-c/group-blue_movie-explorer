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
  errors: {
    passwordsDoNotMatch: "Passwords do not match.",
    emailTaken: "This email is already registered. Please sign in instead.",
    notFound:
      "No account found with this email. Please create an account first.",
    wrongPassword: "Incorrect password. Please try again.",
  },
  session: {
    title: "You are signed in",
    signedInAs: (name: string) => `Signed in as ${name}.`,
    signOut: "Sign out",
  },
} as const;
