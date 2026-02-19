import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './TermsConditions.css'; // Import custom styles for layout fixes
import { updateMetaTags } from '../utils/seo';

const TermsConditions = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
        updateMetaTags({
            title: "Terms & Conditions",
            description: "Review the Terms and Conditions governing use of the NeuZenAI website and services.",
            url: "https://neuzenai.com/terms-conditions",
        });
    }, []);

    return (
        <div className="terms-conditions-wrapper">
            <h1 className="text-4xl font-extrabold mb-8 text-[#ff4500]">Terms & Conditions of Use</h1>

            <div className="space-y-8 text-gray-800 leading-relaxed text-lg">
                <section>
                    <p className="mb-4 text-sm text-gray-500">Last updated: February 18, 2026</p>
                    <p className="mb-4">
                        These Terms and Conditions (“Terms”) apply to www.neuzenai.com and any other NeuZenAI Website on or accessible via www.neuzenai.com (collectively, the “Websites”) that links to these Terms.
                    </p>
                    <p className="mb-4">
                        The Websites are operated by NeuZenAI (“NeuZenAI”), a company dedicated to advancing artificial intelligence solutions. To contact us, please email contact@neuzenai.com.
                    </p>
                    <p className="mb-4">
                        Some Websites and certain content may be subject to different or additional terms. By accessing any other Websites or content, you agree to be bound by any additional terms that govern use of each such Website or such content.
                    </p>
                    <p className="mb-4">
                        Please read these Terms carefully as they contain important information regarding your legal rights, remedies and obligations with respect to your use of the Websites, including but not limited to various limitations, exclusions, and indemnities.
                    </p>
                    <p className="mb-4">
                        By accessing or using the Websites, and the content and services available via the Websites, you signify that you have read, understand and agree to be bound by these Terms in all respects with respect to the Websites; such agreement will be deemed for all legal purposes to be in writing and legally enforceable as a signed written agreement. If you are not willing to be bound by each and every term or condition, or if any representation made herein by you is not true, you may not use, and must cease using, the Websites.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">Definitions and Interpretation</h2>
                    <p className="mb-4">
                        For clarity and comprehension, we have defined certain words used in the Terms and on the Websites. Additional definitions are included elsewhere in the Terms.
                    </p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li><strong>"Content"</strong> means all materials and content, including designs, editorial, text, graphics, audiovisual materials, multimedia elements, photographs, videos, music, sound recordings, reports, documents, software, information, formulae, patterns, data and any other work.</li>
                        <li><strong>“NeuZenAI Parties”</strong> refers collectively and inclusively to NeuZenAI, including its officers, directors, partners, principals or equivalent; personnel; affiliates; business associates; licensors; and contractors and subcontractors.</li>
                        <li><strong>“Registered User”</strong> means a User who has registered and created an Account with NeuZenAI to access enhanced features of a Website.</li>
                        <li><strong>“User”</strong> means all users of a Website.</li>
                        <li><strong>“you"</strong> means you as an individual user of a Website.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">About the Websites</h2>
                    <p className="mb-4">
                        The Websites provide information about NeuZenAI, including thought leadership and the services and products we provide. References to “the Website,” “the Websites”, and “www.neuzenai.com” include all software, content and features provided within the relevant Website(s).
                    </p>
                    <p className="mb-4">
                        The Websites offer a range of interactive features, such as access to premium and personalised content, user profiles, reading lists, commenting and other publicly accessible collaborative features. We may add other features from time to time. Certain features are available only to Registered Users.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">Informational Purposes Only</h2>
                    <p className="mb-4">
                        The Websites and content available within them is for informational purposes only. Neither the Websites nor the content available within them constitutes professional advice, and neither should be relied upon by you or any third party. Before making any decision or taking any action, you should consult with professional advisers.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">Changes to and Availability of the Websites</h2>
                    <p className="mb-4">
                        The Websites are made available on an “as is” basis with no representation or warranty with respect to their functionality or availability and with no guarantee that they are complete, accurate, or timely nor any guarantee regarding any results you or others may obtain from their use. Access to all or parts of any of the Websites may be suspended at any time without notice.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">Your Responsibilities</h2>
                    <h3 className="text-xl font-semibold mb-2">Acceptable Conduct</h3>
                    <p className="mb-4">
                        You will use the Websites only for lawful purposes. If at any time you become aware of any violation, by any person or entity, of any part of these Terms, you will immediately notify us and provide assistance to remedy such violation.
                    </p>

                    <h3 className="text-xl font-semibold mb-2">Prohibited Conduct</h3>
                    <p className="mb-2">In using the Websites, you must not do any of the following:</p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li>Post, transmit or otherwise make available any materials that are threatening, harassing, defamatory, obscene, or potentially harmful (including Viruses).</li>
                        <li>Post materials protected by copyright or other proprietary rights without consent.</li>
                        <li>Use the Websites for any commercial purpose or for processing data on behalf of a third party.</li>
                        <li>Use the Websites for fraudulent or unlawful purposes.</li>
                        <li>Interfere with or disrupt the operation of the Websites or servers.</li>
                        <li>Restrict or inhibit any other person from using the Websites.</li>
                        <li>Reproduce, modify, or exploit any portion of the Websites without NeuZenAI’s express prior written consent.</li>
                        <li>Reverse engineer, decompile or disassemble any portion of the Websites.</li>
                        <li>Systematically download, scrape, or data mine content from the Websites without express consent.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">Registration</h2>
                    <p className="mb-4">
                        Certain features are available only to Registered Users. To register, you will need to provide certain information about yourself and create a username and password. You agree to provide accurate information and maintain the confidentiality of your account credentials.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">Intellectual Property</h2>
                    <p className="mb-4">
                        All right, title, and interest in and to the Websites and all Content ("Our Content") are fully vested in us, our licensors, or our suppliers and protected by applicable laws. You agree not to copy, modify, or otherwise exploit Our Content without written authorization.
                    </p>
                    <p className="mb-4">
                        You may not use the “NeuZenAI” trade name, trademarks, service marks, logos or designs in connection with any product or service that is not of NeuZenAI, nor in any manner that is likely to cause confusion.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">Limitation of Liability</h2>
                    <p className="mb-4">
                        The Websites are provided for information purposes only. To the maximum extent permitted by applicable law, NeuZenAI excludes all liability for any loss or damage of whatever kind arising in connection with your use of the Websites.
                    </p>
                    <p className="mb-4 font-semibold">
                        TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE NEUZENAI PARTIES DISCLAIM ALL LIABILITY FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE LOSSES OR DAMAGES ARISING UNDER OR IN CONNECTION WITH THESE TERMS OR THE USE OF THE WEBSITE.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">Indemnification</h2>
                    <p className="mb-4">
                        You agree to defend, indemnify, and hold the NeuZenAI Parties harmless from and against any claims, damages, costs, and expenses arising from your use of the Websites or any violation of these Terms.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">General Provisions</h2>
                    <p className="mb-4">
                        <strong>Amendments:</strong> We reserve the right to amend these Terms at any time without notice. The latest version will be published on the Websites.
                    </p>
                    <p className="mb-4">
                        <strong>Privacy:</strong> By using the Websites, you consent to the collection, use, and disclosure of your personal information as described in our Privacy Policy.
                    </p>
                    <p className="mb-4">
                        <strong>Applicable Law:</strong> These Terms are governed by the laws of the jurisdiction in which NeuZenAI is headquartered, without regard to its conflict of law provisions.
                    </p>
                </section>

                <section className="border-t border-gray-200 pt-8 mt-12">
                    <p className="text-sm text-gray-500 text-center">
                        © 2023 NeuZenAI. All rights reserved. NeuZenAI refers to the NeuZenAI network and/or one or more of its member firms. This content is for general information purposes only.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default TermsConditions;
