import Link from "next/link"
import { CheckCircle2 } from "lucide-react"
import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-svh p-6 md:p-10 mt-10 bg-linear-to-b from-slate-50 to-white flex items-center">
      <div className="mx-auto w-full max-w-6xl md:px-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-16">
          <div className="w-full max-w-lg mx-auto flex items-center md:col-span-2">
            <div className="rounded-xl border border-slate-200/60 bg-white/80 backdrop-blur shadow-sm p-6 md:p-8 w-full">
              <LoginForm />
            </div>
          </div>
          <div className="w-full max-w-2xl mx-auto flex items-center md:border-l md:border-slate-200 md:pl-12 md:col-span-3">
            <div className="rounded-xl border border-slate-200/60 bg-white/80 backdrop-blur shadow-sm p-6 md:p-8 w-full">
              <div className="space-y-5">
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-slate-900">New to Immo Cloud?</h3>
                  <p className="text-sm text-slate-600">Create your free account to:</p>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-teal-600 mt-0.5" />
                    <span className="text-sm text-slate-700">Book appointments directly with sellers.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-teal-600 mt-0.5" />
                    <span className="text-sm text-slate-700">Save and follow your favorite listings.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-teal-600 mt-0.5" />
                    <span className="text-sm text-slate-700">Receive useful buying and selling tips.</span>
                  </li>
                </ul>
                <Link
                  href="/signup"
                  className="inline-flex w-full h-10 items-center justify-center rounded-md border border-amber-300 bg-amber-500 text-white hover:bg-amber-600 transition-colors"
                >
                  Create account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
