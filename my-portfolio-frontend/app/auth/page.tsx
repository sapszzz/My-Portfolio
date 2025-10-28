'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../../context/AuthContext'
import { motion, AnimatePresence } from 'framer-motion'
import Footer from '../../components/Footer'
import {
    FaGoogle,
    FaGithub,
    FaLinkedin,
    FaEye,
    FaEyeSlash,
} from 'react-icons/fa'

export default function AuthPage() {
    const router = useRouter()
    const { login } = useAuth()

    const [isLoginView, setIsLoginView] = useState(true)
    const [loginForm, setLoginForm] = useState({ usernameOrEmail: '', password: '' })
    const [registerForm, setRegisterForm] = useState({ username: '', email: '', password: '' })
    const [touched, setTouched] = useState<{ [key: string]: boolean }>({})
    const [errors, setErrors] = useState<{ [key: string]: string }>({})
    const [showPassword, setShowPassword] = useState(false)
    const [showRegisterPassword, setShowRegisterPassword] = useState(false)

    useEffect(() => {
        if (isLoginView) validateLogin()
        else validateRegister()
    }, [loginForm, registerForm, isLoginView])

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name } = e.target
        setTouched(prev => ({ ...prev, [name]: true }))
    }

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>,
        formType: 'login' | 'register'
    ) => {
        const { name, value } = e.target
        if (formType === 'login') {
            setLoginForm(prev => ({ ...prev, [name]: value }))
            if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
        } else {
            setRegisterForm(prev => ({ ...prev, [name]: value }))
            if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const validateLogin = () => {
        const newErrors: { [key: string]: string } = {}
        if (!loginForm.usernameOrEmail.trim()) newErrors.usernameOrEmail = 'Required'
        if (!loginForm.password) newErrors.password = 'Required'
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const validateRegister = () => {
        const newErrors: { [key: string]: string } = {}
        if (!registerForm.username.trim()) newErrors.username = 'Required'
        if (!/\S+@\S+\.\S+/.test(registerForm.email)) newErrors.email = 'Invalid email'
        if (!registerForm.password || registerForm.password.length < 6)
            newErrors.password = 'Minimum 6 characters required'
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!validateLogin()) return
        const success = await login(loginForm.usernameOrEmail, loginForm.password)
        if (success) router.push('/dashboard')
        else setErrors({ password: 'Invalid credentials' })
    }

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault()
        if (!validateRegister()) return
        alert('Registered! (Simulated)')
    }

    const shouldShowError = (fieldName: string) => touched[fieldName] && errors[fieldName]

    const renderPasswordField = (
        value: string,
        onChange: any,
        error: string,
        isVisible: boolean,
        toggleVisibility: () => void,
        name: string,
        label = 'Password'
    ) => (
        <div>
            <div className="relative">
                <label htmlFor={name} className="sr-only">{label}</label>
                <input
                    id={name}
                    type={isVisible ? 'text' : 'password'}
                    name={name}
                    placeholder={label}
                    value={value}
                    onChange={onChange}
                    onBlur={handleBlur}
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? `${name}-error` : undefined}
                    className={`w-full px-4 py-3 pr-12 rounded-xl bg-gray-50 border focus:outline-none focus:ring-2 focus:ring-black shadow-sm placeholder:text-gray-400 ${error ? 'border-red-500' : 'border-gray-300'
                        }`}
                    autoComplete={name === 'password' ? (isLoginView ? 'current-password' : 'new-password') : undefined}
                />
                <motion.button
                    type="button"
                    onClick={toggleVisibility}
                    aria-label={isVisible ? 'Hide password' : 'Show password'}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileTap={{ rotate: 20, scale: 1.1 }}
                    whileHover={{ scale: 1.2 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="absolute top-1/3 right-3 -translate-y-1/2 text-gray-600 hover:text-black"
                    tabIndex={0}
                >
                    {isVisible ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                </motion.button>
            </div>
            {shouldShowError(name) && (
                <p id={`${name}-error`} className="text-red-500 text-sm mt-1" role="alert">
                    {error}
                </p>
            )}
        </div>
    )

    return (
        <div className="min-h-screen flex flex-col bg-white font-inter">
            <main className="flex-grow px-4 py-8">
                <div className="relative w-full max-w-6xl mx-auto rounded-3xl shadow-2xl overflow-hidden border border-gray-200 grid grid-cols-1 md:grid-cols-2">
                    {/* Left Panel */}
                    <motion.div
                        className="z-10 bg-cover bg-center bg-no-repeat text-white p-6 sm:p-10 flex flex-col justify-center relative min-h-[400px] sm:min-h-[500px] md:min-h-[600px]"
                        style={{ backgroundImage: "url('/images/formbackground.jpeg')" }}
                        initial={{ x: -100 }}
                        animate={{ x: 0 }}
                        transition={{ duration: 0.6, type: 'spring', stiffness: 60 }}
                    >
                        <div className="absolute inset-0 bg-black/60 z-0 rounded-3xl" />
                        <div className="relative z-10 text-center px-4 sm:px-8">
                            <motion.h2
                                className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                {isLoginView ? 'Welcome Back!' : 'Join the Community'}
                            </motion.h2>
                            <p className="mb-6 text-base sm:text-lg">
                                {isLoginView ? "Don't have an account?" : 'Already have an account?'}
                            </p>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => {
                                    setIsLoginView(!isLoginView)
                                    setTouched({})
                                    setErrors({})
                                }}
                                className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-black transition"
                            >
                                {isLoginView ? 'Register' : 'Login'}
                            </motion.button>
                        </div>
                    </motion.div>

                    {/* Right Panel - Forms */}
                    <div className="relative w-full h-full overflow-hidden min-h-[400px] sm:min-h-[500px] md:min-h-[600px]">
                        <AnimatePresence mode="wait">
                            {isLoginView ? (
                                <motion.div
                                    key="login"
                                    className="absolute inset-0 px-4 sm:px-6 md:px-8 lg:px-12 py-10 sm:py-12 md:py-16 bg-white flex items-center justify-center"
                                    initial={{ x: '100%', opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: '-100%', opacity: 0 }}
                                    transition={{ duration: 0.7, type: 'spring', damping: 18 }}
                                >
                                    <form onSubmit={handleLogin} className="w-full max-w-md space-y-6" noValidate>
                                        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4">Login</h2>
                                        <input
                                            id="usernameOrEmail"
                                            type="text"
                                            name="usernameOrEmail"
                                            placeholder="Username or Email"
                                            value={loginForm.usernameOrEmail}
                                            onChange={e => handleChange(e, 'login')}
                                            onBlur={handleBlur}
                                            className={`w-full px-4 py-3 rounded-xl bg-gray-50 border focus:outline-none focus:ring-2 focus:ring-black shadow-sm placeholder:text-gray-400 ${shouldShowError('usernameOrEmail') ? 'border-red-500' : 'border-gray-300'
                                                }`}
                                            autoComplete="username"
                                        />
                                        {shouldShowError('usernameOrEmail') && (
                                            <p className="text-red-500 text-sm">{errors.usernameOrEmail}</p>
                                        )}
                                        {renderPasswordField(
                                            loginForm.password,
                                            (e: any) => handleChange(e, 'login'),
                                            shouldShowError('password') ? errors.password : '',
                                            showPassword,
                                            () => setShowPassword(!showPassword),
                                            'password'
                                        )}
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.97 }}
                                            type="submit"
                                            className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-900"
                                        >
                                            Login
                                        </motion.button>
                                        <div className="text-center mt-8">
                                            <p className="text-sm text-gray-500 mb-3">or login with</p>
                                            <div className="flex justify-center gap-6 sm:gap-8 text-2xl">
                                                <a href="#" className="hover:text-red-600 hover:scale-110 transition-transform"><FaGoogle /></a>
                                                <a href="#" className="hover:text-black hover:scale-110 transition-transform"><FaGithub /></a>
                                                <a href="#" className="hover:text-blue-700 hover:scale-110 transition-transform"><FaLinkedin /></a>
                                            </div>
                                        </div>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="register"
                                    className="absolute inset-0 px-4 sm:px-6 md:px-8 lg:px-12 py-10 sm:py-12 md:py-16 bg-white flex items-center justify-center"
                                    initial={{ x: '-100%', opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: '100%', opacity: 0 }}
                                    transition={{ duration: 0.7, type: 'spring', damping: 18 }}
                                >
                                    <form onSubmit={handleRegister} className="w-full max-w-md space-y-6" noValidate>
                                        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4">Register</h2>
                                        <input
                                            type="text"
                                            name="username"
                                            placeholder="Username"
                                            value={registerForm.username}
                                            onChange={e => handleChange(e, 'register')}
                                            onBlur={handleBlur}
                                            className={`w-full px-4 py-3 rounded-xl bg-gray-50 border focus:outline-none focus:ring-2 focus:ring-black shadow-sm placeholder:text-gray-400 ${shouldShowError('username') ? 'border-red-500' : 'border-gray-300'
                                                }`}
                                        />
                                        {shouldShowError('username') && (
                                            <p className="text-red-500 text-sm">{errors.username}</p>
                                        )}
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Email"
                                            value={registerForm.email}
                                            onChange={e => handleChange(e, 'register')}
                                            onBlur={handleBlur}
                                            className={`w-full px-4 py-3 rounded-xl bg-gray-50 border focus:outline-none focus:ring-2 focus:ring-black shadow-sm placeholder:text-gray-400 ${shouldShowError('email') ? 'border-red-500' : 'border-gray-300'
                                                }`}
                                        />
                                        {shouldShowError('email') && (
                                            <p className="text-red-500 text-sm">{errors.email}</p>
                                        )}
                                        {renderPasswordField(
                                            registerForm.password,
                                            (e: any) => handleChange(e, 'register'),
                                            shouldShowError('password') ? errors.password : '',
                                            showRegisterPassword,
                                            () => setShowRegisterPassword(!showRegisterPassword),
                                            'password'
                                        )}
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.97 }}
                                            type="submit"
                                            className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-900"
                                        >
                                            Register
                                        </motion.button>
                                    </form>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
