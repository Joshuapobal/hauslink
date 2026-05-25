import RegisterForm  from '@/components/forms/RegisterForm'
export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="/images/hauslink-logo.png" 
            alt="HausLink" 
            className="h-12 w-auto mx-auto"
          />
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Join HausLink today
          </p>
        </div>
        
        <RegisterForm />
      </div>
    </div>
  )
}