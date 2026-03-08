import LoginForm from '@/components/forms/LoginForm'

export const metadata = {
  title: 'Admin Login - Uganda Education Bridge',
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-blue-900 to-accent flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      {/* Login Form */}
      <div className="relative z-10">
        <LoginForm />
      </div>
    </div>
  )
}
