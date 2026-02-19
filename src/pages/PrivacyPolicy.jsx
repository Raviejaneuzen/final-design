import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './PrivacyPolicy.css'; // Import custom styles for layout fixes
import { updateMetaTags } from '../utils/seo';

const PrivacyPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
        updateMetaTags({
            title: "Privacy Policy",
            description: "Understand how NeuZenAI collects, uses, and protects your personal information.",
            url: "https://neuzenai.com/privacy-policy",
        });
    }, []);

    return (
        <div className="privacy-policy-wrapper">
            <h1 className="text-4xl font-extrabold mb-8 text-[#ff4500]">Privacy Policy</h1>

            <div className="space-y-8 text-gray-800 leading-relaxed text-lg">
                <section>
                    <p className="mb-4">
                        NeuZenAI is an AI and research company working to build reliable, interpretable, and steerable AI systems.
                    </p>
                    <p className="mb-4">
                        This Privacy Policy explains how we collect, use, disclose, and process your personal data when you use our website and other places where NeuZenAI acts as a data controller—for example, when you interact with neuzenai.com or other products as a consumer for personal use ("Services") or when NeuZenAI operates and provides our commercial customers and their end users with access to our commercial products, such as the NeuZenAI Enterprise solutions (“Commercial Services”).
                    </p>
                    <p className="mb-4">
                        This Privacy Policy does not apply where NeuZenAI acts as a data processor and processes personal data on behalf of commercial customers using NeuZenAI’s Commercial Services – for example, your employer has provisioned you a NeuZenAI for Business account, or you're using an app that is powered on the back-end with NeuZenAI models. In those cases, the commercial customer is the controller, and you can review their policies for more information about how they handle your personal data.
                    </p>
                    <p className="mb-4">
                        This Privacy Policy also describes your privacy rights. More information about your rights, and how to exercise them, is set out in Section 4 (“Rights and Choices”).
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">1. Collection of Personal Data</h2>
                    <p className="mb-4">We collect the following categories of personal data:</p>

                    <h3 className="text-xl font-semibold mb-2">Personal data you provide to us directly</h3>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li><strong>Identity and Contact Data:</strong> NeuZenAI collects identifiers, including your name, email address, and phone number when you sign up for a NeuZenAI account, or to receive information on our Services. We may also collect or generate indirect identifiers.</li>
                        <li><strong>Payment Information:</strong> We shall collect your payment information if you choose to purchase access to NeuZenAI’s products and services.</li>
                        <li><strong>Inputs and Outputs:</strong> You are able to interact with our Services in a variety of formats, including but not limited to chat, coding, and agentic sessions (“Prompts” or "Inputs"), which generate responses and actions (“Outputs”) based on your Inputs. This includes third-party applications you choose to integrate with our Services. If you include personal data or reference external content in your Inputs, we will collect that information and this information may be reproduced in your Outputs.</li>
                        <li><strong>Feedback on your use of our Services:</strong> We appreciate feedback, including ideas and suggestions for improvement or rating an Output in response to an Input ("Feedback"). If you rate an Output in response to an Input—for example, by using the thumbs up/thumbs down icon—we will store the entire related conversation as part of your Feedback.</li>
                        <li><strong>Communication Information:</strong> If you communicate with us, including via our chatbot on our Help site, we collect your name, contact information, and the contents of any messages you send.</li>
                    </ul>

                    <h3 className="text-xl font-semibold mb-2">Personal data we receive automatically from your use of the Services</h3>
                    <p className="mb-2">When you use the Services, we also receive certain technical data automatically (described below, collectively “Technical Information”). This includes:</p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li><strong>Device and Connection Information:</strong> Consistent with your device or browser permissions, your device or browser automatically sends us information about when and how you install, access, or use our Services. This includes information such as your device type, operating system information, browser information and web page referers, mobile network, connection information, mobile operator or internet service provider (ISP), time zone setting, IP address (including information about the location of the device derived from your IP address), identifiers (including device or advertising identifiers, probabilistic identifiers, and other unique personal or online identifiers), and device location.</li>
                        <li><strong>Usage Information:</strong> We collect information about your use of the Services, such as the dates and times of access, browsing history, search, information about the links you click, pages you view, and other information about how you use the Services, and technology on the devices you use to access the Services.</li>
                        <li><strong>Log and Troubleshooting Information:</strong> We collect information about how our Services are performing when you use them. This information includes log files. If you or your device experiences an error, we may collect information about the error, the time the error occurred, the feature being used, the state of the application when the error occurred, and any communications or content provided at the time the error occurred.</li>
                        <li><strong>Cookies & Similar Technologies:</strong> We and our service providers use cookies, scripts, or similar technologies (“Cookies”) to manage the Services and to collect information about you and your use of the Services. These technologies help us to recognize you, customize or personalize your experience, market additional products or services to you, and analyze the use of our Services to make them safer and more useful to you. Use of our Services constitutes consent to our use of Cookies.</li>
                    </ul>

                    <h3 className="text-xl font-semibold mb-2">Personal data we collect or receive to train our models</h3>
                    <p className="mb-4">
                        NeuZenAI obtains personal data from third party sources in order to train our models. Specifically, we train our models using data from publicly available information via the Internet, datasets obtained through commercial agreements, and data provided by users or crowd workers (including Inputs and Outputs unless opted out).
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">2. Uses of Personal Data Permitted Under Applicable Data Protection Laws</h2>
                    <p className="mb-4">We use your personal data for the following purposes:</p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li>To provide, maintain and facilitate any products and services offered to you with respect to your NeuZenAI account.</li>
                        <li>To provide, maintain and facilitate optional services and features that enhance platform functionality and user experience.</li>
                        <li>To communicate with you, including to send you information about our Services and events.</li>
                        <li>To create and administer your NeuZenAI account.</li>
                        <li>To facilitate payments for products and services provided by NeuZenAI.</li>
                        <li>To prevent and investigate fraud, abuse, and violations of our Usage Policy, unlawful or criminal activity, unauthorized access to or use of personal data or NeuZenAI systems and networks.</li>
                        <li>To investigate and resolve disputes and security issues.</li>
                        <li>To debug and to identify and repair errors that impair existing functionality.</li>
                        <li>To improve the Services and conduct research, including training our models.</li>
                        <li>To enforce our Terms of Service and similar terms and agreements.</li>
                    </ul>
                    <p className="mb-4">
                        We may use your Inputs and Outputs to train our models and improve our Services, unless you opt out through your account settings. Even if you opt-out, we will use Inputs and Outputs for model improvement when conversations are flagged for safety review or explicitly reported.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">3. How We Disclose Personal Data</h2>
                    <p className="mb-4">NeuZenAI will disclose personal data to the following categories of third parties for the purposes explained in this Policy:</p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li><strong>Affiliates & corporate partners:</strong> NeuZenAI discloses the categories of personal data described above between and among its affiliates and related entities.</li>
                        <li><strong>Service providers & business partners:</strong> NeuZenAI may disclose personal data with service providers and business partners for a variety of business purposes, including hosting, research, auditing, and data processing.</li>
                    </ul>
                    <p className="mb-4">NeuZenAI may also disclose personal data in the following circumstances:</p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li>As part of a significant corporate event, such as a merger or acquisition.</li>
                        <li>Pursuant to regulatory or legal requirements, safety, rights of others, and to enforce our rights or our terms.</li>
                        <li>With an individual's consent.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">4. Rights and Choices</h2>
                    <p className="mb-4">
                        Depending on where you live, you may enjoy certain rights regarding your personal data. To exercise your rights, please email us at <a href="mailto:contact@neuzenai.com" className="text-[#ff4500] hover:underline">contact@neuzenai.com</a>.
                    </p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li><strong>Right to know:</strong> The right to know what personal data NeuZenAI processes about you.</li>
                        <li><strong>Access & data portability:</strong> The right to request a copy of the personal data NeuZenAI processes about you.</li>
                        <li><strong>Deletion:</strong> The right to request that we delete personal data collected from you.</li>
                        <li><strong>Correction:</strong> The right to request that we correct inaccurate personal data.</li>
                        <li><strong>Objection:</strong> The right to object to processing of your personal data.</li>
                        <li><strong>Restriction:</strong> The right to restrict our processing of your personal data.</li>
                        <li><strong>Withdrawal of consent:</strong> Where processing is based on consent, you have the right to withdraw it.</li>
                    </ul>
                    <p className="mb-4">
                        NeuZenAI does not “sell” your personal data as that term is defined by applicable laws. You can opt-out of sharing your personal data for targeted advertising to promote our products and services.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">5. Data Transfers</h2>
                    <p className="mb-4">
                        When you access our website or Services, your personal data may be transferred to our servers in the US, or to other countries. Where information is transferred, we ensure it benefits from an adequate level of data protection by relying on adequacy decisions or standard contractual clauses.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">6. Data Retention and Security</h2>
                    <p className="mb-4">
                        NeuZenAI retains your personal data for as long as reasonably necessary for the purposes outlined in this Privacy Policy. We implement appropriate technical and organizational security measures designed to protect personal data from loss, misuse, and unauthorized access.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">7. Children</h2>
                    <p className="mb-4">
                        Our Services are not directed towards children under the age of 18. If you become aware that a child under 18 has provided us with personal data, please email us at <a href="mailto:contact@neuzenai.com" className="text-[#ff4500] hover:underline">contact@neuzenai.com</a>.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">8. Changes to Our Privacy Policy</h2>
                    <p className="mb-4">
                        NeuZenAI may update this Privacy Policy from time to time. We will notify you of any material changes and update the Effective Date on our website.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">9. Contact Information</h2>
                    <p className="mb-4">
                        If you have any questions about this Privacy Policy, or have any questions, complaints or requests regarding your personal data, you can contact us as described below.
                    </p>
                    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                        <h3 className="text-xl font-bold mb-4">NeuZenAI Headquarters</h3>
                        <p className="mb-2"><strong>Dallas, U.S.A</strong></p>
                        <p className="mb-4">
                            702 S Denton Tap Rd, Suite # 110<br />
                            Coppell, TX 75019
                        </p>

                        <h3 className="text-xl font-bold mb-4 mt-6">NeuZenAI India</h3>
                        <p className="mb-2"><strong>Hyderabad, India</strong></p>
                        <p className="mb-4">
                            T Hub Phase 2, Inorbit Mall Rd<br />
                            Madhapur, Hyderabad 500032
                        </p>

                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <p className="mb-2">You can email us at <a href="mailto:contact@neuzenai.com" className="text-[#ff4500] hover:underline">contact@neuzenai.com</a></p>
                            <p>For data protection inquiries, contact our Data Protection Officer at <a href="mailto:contact@neuzenai.com" className="text-[#ff4500] hover:underline">contact@neuzenai.com</a></p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-black">10. Regional Supplemental Disclosures</h2>
                    <p className="mb-4">
                        <strong>For Residents of Canada:</strong> Consent to this policy includes consent to the collection, use, processing, and disclosure of your personal data. Transfers may occur to other jurisdictions including the US.
                    </p>
                    <p className="mb-4">
                        <strong>For Residents of Brazil:</strong> We process data in accordance with the Brazilian General Data Protection Law (LGPD). You have rights to confirmation, access, correction, anonymization, portability, and more. International transfers are governed by standard contractual clauses approved by the ANPD.
                    </p>
                    <p className="mb-4">
                        <strong>For Residents of the Republic of Korea:</strong><br />
                        Note: For specific domestic representative details in the Republic of Korea, please refer to our local filings or contact us directly at <a href="mailto:contact@neuzenai.com" className="text-[#ff4500] hover:underline">contact@neuzenai.com</a>.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
