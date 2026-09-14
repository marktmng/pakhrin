"use client";

import React, { useEffect } from "react";
import { motion, Variants, useMotionValue, useSpring } from "framer-motion";

const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } }
};

function WiRemPrivacyPolicy() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            mouseX.set(e.clientX - 200);
            mouseY.set(e.clientY - 200);
        };

        window.addEventListener("mousemove", updateMousePosition);
        return () => {
            window.removeEventListener("mousemove", updateMousePosition);
        };
    }, [mouseX, mouseY]);

    return (
        <div className="relative flex flex-col w-full min-h-screen bg-[#0E120E] text-gray-300 pt-40 pb-24 px-6 md:px-20 lg:px-40 font-sans overflow-hidden">

            {/* Interactive Cursor Spotlight Glow */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 w-[400px] h-[400px] bg-[#B68A2D]/15 blur-[100px] rounded-full z-0"
                style={{
                    x: cursorX,
                    y: cursorY,
                }}
            />

            <div className="relative max-w-4xl mx-auto space-y-16 z-10">

                {/* Header */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeUpVariant}
                    className="space-y-6 text-center mt-8"
                >
                    <div className="flex justify-center mb-10">
                        <div className="w-16 h-16 rounded-full bg-[#B68A2D]/10 flex items-center justify-center border border-[#B68A2D]/20 shadow-[0_0_30px_rgba(182,138,45,0.3)]">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-[#B68A2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#B68A2D]">
                        WiRem Privacy Policy
                    </h1>
                    <p className="text-gray-400 text-sm md:text-base tracking-[0.2em] uppercase">
                        Effective date: September 14, 2026
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="text-lg leading-relaxed space-y-6 text-center max-w-2xl mx-auto"
                >
                    <p>
                        Pakhreen operates the WiRem mobile application ("WiRem" or the "App").
                    </p>
                    <p>
                        This Privacy Policy explains how WiRem handles information when you use the App.
                    </p>
                </motion.div>

                {/* Section 1 */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="space-y-8"
                >
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#B68A2D] flex items-center gap-4">
                            <span className="text-sm font-normal border border-[#B68A2D]/30 px-3 py-1 rounded-full">01</span>
                            Information Collected
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-[#B68A2D]/30 to-transparent" />
                    </div>
                    <p className="leading-relaxed">
                        WiRem is designed to operate primarily on the user's device. WiRem does not require user accounts and does not collect personal information such as names, addresses, phone numbers, or email addresses through the App.
                    </p>

                    <div className="space-y-4 pl-6 border-l border-[#B68A2D]/20 hover:border-[#B68A2D]/50 transition-colors duration-500">
                        <h3 className="text-xl font-medium text-gray-200">Wi-Fi Network Information</h3>
                        <p className="leading-relaxed text-gray-400">
                            WiRem accesses the Wi-Fi network information available on the Android device, including the Wi-Fi network name (SSID), to determine when a user arrives at or leaves a Wi-Fi network.
                        </p>
                        <p className="leading-relaxed text-gray-400">
                            For example, users can create a reminder associated with a Wi-Fi network such as a home or workplace.
                        </p>
                        <p className="leading-relaxed text-gray-400">
                            Wi-Fi network information used by WiRem is processed locally on the device and is not transmitted to Pakhreen's servers.
                        </p>
                    </div>

                    <div className="space-y-4 pl-6 border-l border-[#B68A2D]/20 hover:border-[#B68A2D]/50 transition-colors duration-500">
                        <h3 className="text-xl font-medium text-gray-200">Location Permission</h3>
                        <p className="leading-relaxed text-gray-400">
                            Android requires applications that access certain Wi-Fi information to request location permissions.
                        </p>
                        <p className="leading-relaxed text-gray-400">
                            WiRem requests:
                        </p>
                        <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2 marker:text-[#B68A2D]">
                            <li>Approximate location permission</li>
                            <li>Precise location permission</li>
                            <li>Background location permission</li>
                        </ul>
                        <p className="leading-relaxed text-gray-400">
                            WiRem uses these permissions because Android requires location access for Wi-Fi network detection and background Wi-Fi monitoring.
                        </p>
                        <p className="leading-relaxed text-gray-400">
                            WiRem does not use GPS location to track movements or build a location history.
                        </p>
                        <p className="leading-relaxed text-gray-400">
                            Background location permission allows WiRem to continue monitoring Wi-Fi changes when the App is running in the background or when not actively in use.
                        </p>
                        <p className="leading-relaxed text-gray-400">
                            WiRem uses this capability solely to provide its Wi-Fi arrival and departure reminder functionality.
                        </p>
                    </div>

                    <div className="space-y-4 pl-6 border-l border-[#B68A2D]/20 hover:border-[#B68A2D]/50 transition-colors duration-500">
                        <h3 className="text-xl font-medium text-gray-200">Reminder Information</h3>
                        <p className="leading-relaxed text-gray-400">
                            When a reminder is created, WiRem may store information such as:
                        </p>
                        <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2 marker:text-[#B68A2D]">
                            <li>Wi-Fi network name</li>
                            <li>Reminder type (arrival or departure)</li>
                            <li>Reminder message</li>
                            <li>Reminder schedule or conditions</li>
                            <li>Notification settings</li>
                        </ul>
                        <p className="leading-relaxed text-gray-400">
                            This information is stored locally on the device and is used to provide the App's functionality.
                        </p>
                    </div>
                </motion.section>

                {/* Section 2 */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="space-y-6"
                >
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#B68A2D] flex items-center gap-4">
                            <span className="text-sm font-normal border border-[#B68A2D]/30 px-3 py-1 rounded-full">02</span>
                            Notifications
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-[#B68A2D]/30 to-transparent" />
                    </div>
                    <p className="leading-relaxed text-gray-400">
                        WiRem may send local notifications when a configured Wi-Fi reminder is triggered. Notifications are generated by the App on the device. WiRem does not require notification content to be sent to Pakhreen's servers. Notifications can be disabled at any time through the Android device settings.
                    </p>
                </motion.section>

                {/* Section 3 */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="space-y-6"
                >
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#B68A2D] flex items-center gap-4">
                            <span className="text-sm font-normal border border-[#B68A2D]/30 px-3 py-1 rounded-full">03</span>
                            Voice Reminders
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-[#B68A2D]/30 to-transparent" />
                    </div>
                    <p className="leading-relaxed text-gray-400">
                        WiRem may use the device's built-in text-to-speech functionality to provide voice reminders. Voice reminders are generated on the device using Android's text-to-speech capabilities. WiRem does not record, store, or transmit voice data.
                    </p>
                </motion.section>

                {/* Section 4 */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="space-y-6"
                >
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#B68A2D] flex items-center gap-4">
                            <span className="text-sm font-normal border border-[#B68A2D]/30 px-3 py-1 rounded-full">04</span>
                            In-App Purchases and Subscriptions
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-[#B68A2D]/30 to-transparent" />
                    </div>
                    <p className="leading-relaxed text-gray-400">
                        WiRem may offer optional paid features through Google Play, including WiRem Pro subscriptions.
                    </p>
                    <p className="leading-relaxed text-gray-400">
                        Payments and payment information are processed by Google Play. Pakhreen does not receive or store credit card, debit card, or other payment credentials. Google may process purchase and subscription information in accordance with its own privacy policies.
                    </p>
                    <p className="leading-relaxed text-gray-400">
                        WiRem may receive information from Google Play necessary to determine whether a subscription is active and which features the user is entitled to use.
                    </p>
                </motion.section>

                {/* Section 5 */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="space-y-6"
                >
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#B68A2D] flex items-center gap-4">
                            <span className="text-sm font-normal border border-[#B68A2D]/30 px-3 py-1 rounded-full">05</span>
                            Data Storage
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-[#B68A2D]/30 to-transparent" />
                    </div>
                    <p className="leading-relaxed text-gray-400">
                        WiRem stores necessary App data locally on the device. This may include:
                    </p>
                    <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2 marker:text-[#B68A2D]">
                        <li>Wi-Fi network names associated with reminders</li>
                        <li>Reminder messages</li>
                        <li>Reminder configurations</li>
                        <li>Notification state</li>
                        <li>App settings</li>
                        <li>Subscription entitlement information</li>
                    </ul>
                    <p className="leading-relaxed text-gray-400">
                        This information is stored locally using the device's application storage. Pakhreen does not operate a cloud database for WiRem reminder data.
                    </p>
                </motion.section>

                {/* Section 6 */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="space-y-6"
                >
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#B68A2D] flex items-center gap-4">
                            <span className="text-sm font-normal border border-[#B68A2D]/30 px-3 py-1 rounded-full">06</span>
                            Data Sharing
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-[#B68A2D]/30 to-transparent" />
                    </div>
                    <p className="leading-relaxed text-gray-400">
                        Pakhreen does not sell, rent, or share personal information with third parties for advertising purposes. WiRem does not transmit Wi-Fi network names, reminder messages, or device location information to Pakhreen's servers.
                    </p>
                    <p className="leading-relaxed text-gray-400">
                        Third-party services may process information when required to provide their services, including:
                    </p>
                    <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2 marker:text-[#B68A2D]">
                        <li><span className="text-gray-300">Google Play</span> — app distribution, payments, and subscription processing</li>
                        <li><span className="text-gray-300">Android operating system services</span> — Wi-Fi, location permissions, notifications, and text-to-speech functionality</li>
                    </ul>
                    <p className="leading-relaxed text-gray-400">
                        These services operate under their respective privacy policies and terms.
                    </p>
                </motion.section>

                {/* Section 7 */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="space-y-6"
                >
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#B68A2D] flex items-center gap-4">
                            <span className="text-sm font-normal border border-[#B68A2D]/30 px-3 py-1 rounded-full">07</span>
                            Advertising
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-[#B68A2D]/30 to-transparent" />
                    </div>
                    <p className="leading-relaxed text-gray-400">
                        WiRem does not currently display third-party advertisements within the App.
                    </p>
                </motion.section>

                {/* Section 8 */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="space-y-6"
                >
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#B68A2D] flex items-center gap-4">
                            <span className="text-sm font-normal border border-[#B68A2D]/30 px-3 py-1 rounded-full">08</span>
                            Children's Privacy
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-[#B68A2D]/30 to-transparent" />
                    </div>
                    <p className="leading-relaxed text-gray-400">
                        WiRem is not specifically directed toward children. Pakhreen does not knowingly collect personal information from children through the App. Inquiries regarding potential child privacy concerns can be directed to the provided contact channels.
                    </p>
                </motion.section>

                {/* Section 9 */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="space-y-6"
                >
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#B68A2D] flex items-center gap-4">
                            <span className="text-sm font-normal border border-[#B68A2D]/30 px-3 py-1 rounded-full">09</span>
                            Data Security
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-[#B68A2D]/30 to-transparent" />
                    </div>
                    <p className="leading-relaxed text-gray-400">
                        Reasonable measures are taken to protect information handled by WiRem. Because most WiRem data is stored locally on the device, the security of that information also depends on the security of the Android device.
                    </p>
                    <p className="leading-relaxed text-gray-400">
                        Users are advised to employ appropriate device security measures such as screen locks and to keep device software up to date.
                    </p>
                </motion.section>

                {/* Section 10 */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="space-y-6"
                >
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#B68A2D] flex items-center gap-4">
                            <span className="text-sm font-normal border border-[#B68A2D]/30 px-3 py-1 rounded-full">10</span>
                            Data Retention and Deletion
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-[#B68A2D]/30 to-transparent" />
                    </div>
                    <p className="leading-relaxed text-gray-400">
                        WiRem stores reminder and App data locally on the device. Reminders can be deleted through the App. Locally stored WiRem data can also be removed by uninstalling the App or using Android's application storage controls.
                    </p>
                    <p className="leading-relaxed text-gray-400">
                        Questions regarding information associated with a Google Play purchase or subscription should be directed to Google Play, as payment information is processed by Google.
                    </p>
                </motion.section>

                {/* Section 11 */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="space-y-6"
                >
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#B68A2D] flex items-center gap-4">
                            <span className="text-sm font-normal border border-[#B68A2D]/30 px-3 py-1 rounded-full">11</span>
                            Changes to This Privacy Policy
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-[#B68A2D]/30 to-transparent" />
                    </div>
                    <p className="leading-relaxed text-gray-400">
                        This Privacy Policy may be updated periodically to reflect changes to WiRem, related services, or applicable requirements. When changes are made, the Effective Date shown at the beginning of this Privacy Policy will be updated. Users are encouraged to review this page periodically for the latest information.
                    </p>
                </motion.section>

                {/* Section 12 */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="space-y-6 pb-20"
                >
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#B68A2D] flex items-center gap-4">
                            <span className="text-sm font-normal border border-[#B68A2D]/30 px-3 py-1 rounded-full">12</span>
                            Contact Us
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-[#B68A2D]/30 to-transparent" />
                    </div>
                    <div className="bg-[#B68A2D]/5 border border-[#B68A2D]/20 p-8 rounded-lg text-center">
                        <p className="leading-relaxed text-gray-400 mb-4">
                            For questions, concerns, or requests regarding this Privacy Policy or WiRem, please contact:
                        </p>
                        <a href="mailto:contact@pakhreen.com" className="inline-block text-xl tracking-wider text-[#B68A2D] hover:text-[#B68A2D]/80 transition-colors">
                            support@pakhreen.com
                        </a>
                    </div>
                </motion.section>

            </div>
        </div>
    );
}

export default WiRemPrivacyPolicy;
