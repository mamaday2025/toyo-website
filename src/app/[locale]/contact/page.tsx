"use client";

import { Locale, getDictionary } from "@/lib/i18n";
import { useState } from "react";

interface ContactPageProps {
    params: Promise<{ locale: Locale }>;
}

export default function ContactPage({ params }: ContactPageProps) {
    const [locale, setLocale] = useState<Locale>("zh");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    // Unwrap params on mount
    useState(() => {
        params.then((p) => setLocale(p.locale));
    });

    const dict = getDictionary(locale);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // UI placeholder - no backend
        alert(
            locale === "zh"
                ? "感謝您的詢問！我們會盡快回覆。"
                : locale === "ja"
                    ? "お問い合わせありがとうございます。折り返しご連絡いたします。"
                    : "Thank you for your inquiry! We will respond soon."
        );
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <div className="min-h-screen bg-zinc-900 text-zinc-100">
            <div className="container max-w-6xl mx-auto px-4 py-16 md:py-24">
                {/* Header */}
                <div className="text-center mb-12 md:mb-16">
                    <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">
                        {dict.contact.title}
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto">
                        {dict.contact.subtitle}
                    </p>
                </div>

                {/* Intro */}
                <div className="mb-16">
                    <p className="text-base md:text-lg text-zinc-300 leading-relaxed max-w-4xl mx-auto">
                        {dict.contact.intro}
                    </p>
                </div>

                {/* Two-column layout */}
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Left Column - Contact Info */}
                    <div className="space-y-6">
                        {/* Email Card */}
                        <div className="bg-zinc-800 rounded-lg p-6 shadow-lg">
                            <h3 className="text-xl font-semibold mb-3 text-zinc-100">
                                {dict.contact.contactInfo.email.title}
                            </h3>
                            <a
                                href={`mailto:${dict.contact.contactInfo.email.value}`}
                                className="text-blue-400 hover:text-blue-300 transition-colors text-lg block mb-2"
                            >
                                {dict.contact.contactInfo.email.value}
                            </a>
                            <p className="text-sm text-zinc-400">
                                {dict.contact.contactInfo.email.note}
                            </p>
                        </div>

                        {/* Hong Kong Office Card */}
                        <div className="bg-zinc-800 rounded-lg p-6 shadow-lg">
                            <h3 className="text-xl font-semibold mb-3 text-zinc-100">
                                {dict.contact.contactInfo.hongKong.title}
                            </h3>
                            <p className="text-zinc-300 mb-2">
                                {dict.contact.contactInfo.hongKong.phone}
                            </p>
                            <p className="text-zinc-400 text-sm whitespace-pre-line">
                                {dict.contact.contactInfo.hongKong.address}
                            </p>
                        </div>

                        {/* Foshan Factory Card */}
                        <div className="bg-zinc-800 rounded-lg p-6 shadow-lg">
                            <h3 className="text-xl font-semibold mb-3 text-zinc-100">
                                {dict.contact.contactInfo.foshan.title}
                            </h3>
                            <p className="text-zinc-300 mb-2">
                                {dict.contact.contactInfo.foshan.company}
                            </p>
                            <p className="text-zinc-400 text-sm">
                                {dict.contact.contactInfo.foshan.address}
                            </p>
                        </div>

                        {/* Mobile Contact Card */}
                        <div className="bg-zinc-800 rounded-lg p-6 shadow-lg">
                            <h3 className="text-xl font-semibold mb-3 text-zinc-100">
                                {dict.contact.contactInfo.mobile.title}
                            </h3>
                            <a
                                href={`tel:${dict.contact.contactInfo.mobile.value}`}
                                className="text-blue-400 hover:text-blue-300 transition-colors text-lg block mb-2"
                            >
                                {dict.contact.contactInfo.mobile.value}
                            </a>
                            <p className="text-sm text-zinc-400">
                                {dict.contact.contactInfo.mobile.note}
                            </p>
                        </div>
                    </div>

                    {/* Right Column - Contact Form */}
                    <div className="bg-zinc-800 rounded-lg p-8 shadow-lg">
                        <h2 className="text-2xl font-serif font-bold mb-2">
                            {dict.contact.form.title}
                        </h2>
                        <p className="text-zinc-400 text-sm mb-8">
                            {dict.contact.form.subtitle}
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Name Field */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-sm font-medium text-zinc-300 mb-2"
                                >
                                    {dict.contact.form.labels.name}
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({ ...formData, name: e.target.value })
                                    }
                                    placeholder={dict.contact.form.placeholders.name}
                                    className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>

                            {/* Email Field */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-medium text-zinc-300 mb-2"
                                >
                                    {dict.contact.form.labels.email}
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                    placeholder={dict.contact.form.placeholders.email}
                                    className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>

                            {/* Message Field */}
                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-sm font-medium text-zinc-300 mb-2"
                                >
                                    {dict.contact.form.labels.message}
                                </label>
                                <textarea
                                    id="message"
                                    required
                                    rows={6}
                                    value={formData.message}
                                    onChange={(e) =>
                                        setFormData({ ...formData, message: e.target.value })
                                    }
                                    placeholder={dict.contact.form.placeholders.message}
                                    className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-zinc-800"
                            >
                                {dict.contact.form.submit}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
