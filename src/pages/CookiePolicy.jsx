import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './CookiePolicy.css';
import { updateMetaTags } from '../utils/seo';

const CookiePolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
        updateMetaTags({
            title: "Cookie Policy",
            description: "Understand how NeuZenAI uses cookies and other online identification technologies to improve your experience on our website.",
            url: "https://neuzenai.com/cookie-policy",
        });
    }, []);

    return (
        <div className="cookie-policy-wrapper">
            <h1 className="text-4xl font-extrabold mb-8 text-[#ff4500]">Cookie Policy</h1>
            <p className="font-semibold text-gray-500 mb-8 italic">
                This statement was last updated on 18 February 2026.
            </p>

            <section>
                <h2>What are cookies?</h2>
                <p>
                    Cookies are small text files that are placed on your computer by the websites that you visit. They are widely used in order to make websites work, or work more efficiently, as well as to provide information to the owners of the site. The use of cookies is now standard for most websites.
                </p>
            </section>

            <section>
                <h2>Our cookies, your choice</h2>
                <p>We use three categories of cookies on our sites:</p>

                <h3>Necessary Cookies</h3>
                <p>
                    These cookies are necessary for the website to operate. Our website cannot function without these cookies and they can only be disabled by changing your browser preferences.
                </p>

                <h3>Analytical/Performance Cookies</h3>
                <p>
                    These cookies allow us to measure and report on website activity by tracking page visits, visitor locations and how visitors move around the site. The information collected does not directly identify visitors. We drop these cookies to help us analyse the data.
                </p>

                <h3>Marketing & Social Media Cookies</h3>
                <p>
                    Marketing cookies help us provide you with personalised and relevant services or advertising, and track the effectiveness of our digital marketing activities. Social media cookies are set by a range of social media services that we have added to the site to enable you to share our content with your friends and networks. They are capable of tracking your browser across other sites and building up a profile of your interests. This may impact the content and messages you see on other websites you visit. If you do not allow these cookies you may not be able to use or see these sharing tools.
                </p>
            </section>

            <section>
                <h2>Use of cookies on NeuZenAI websites</h2>
                <p>
                    We utilise cookies, and other online identification technologies such as web beacons, or pixels to provide users with an improved user experience.
                </p>

                <h3>Registered users</h3>
                <p>
                    We use these technologies to make navigation of the websites easier for you and to better deliver tailored content to you. If you choose to become a registered user, we will use cookies to facilitate your registration and remember your preferences. If you are a registered user, you will receive the benefits of registration only if the necessary cookies are allowed to operate, which include those cookies used as part of registration.
                </p>

                <h3>Analytics and site statistics</h3>
                <p>
                    We also use these technologies to gather usage information and statistics regarding use of the websites. For example, we collect information about page visits and navigation to determine what articles and topics are of greatest interest and if users are able to find content easily. Likewise, we collect information about which articles and videos are viewed and whether videos are viewed in their entirety to determine what content is of most interest to users. We also use usage information to generate various reports regarding use of the websites. These reports contain aggregated information about users and do not single out users individually. If you are a registered user we may also collect information on what specific interests you have, including what articles you have viewed on the site in order to understand what content interests you most.
                </p>
                <p>
                    Information about the cookies used on our websites can be found below. Individual NeuZenAI sites may use additional cookies or third-party analytics tools. For more information about the cookies and third-party tools used on individual sites, please review the cookie information on the individual sites you visit.
                </p>

                <h3>Measuring effectiveness of our activities</h3>
                <p>
                    We may utilise online identification technologies from marketing partners, third party sites and social media platforms. These technologies help us measure the efficacy of our marketing and awareness campaigns and to understand how visitors navigate to the Websites from a NeuZenAI ad. We use these technologies to compile statistics about visitors who interact with the Websites and other NeuZenAI online content, to gauge the effectiveness of our ads, and to provide more pertinent information to our visitors.
                </p>
            </section>

            <section>
                <h2>Cookie disclosure</h2>
                <p>
                    The following section explains the types, categories, and purpose of cookies on the Websites. By using our cookie preference management tool you can select the types of non-essential cookies placed on your device. By continuing to use these websites you consent to the deployment of necessary cookies for the stated purpose.
                </p>

                <h3>Types of cookies:</h3>
                <ul>
                    <li><strong>Session cookies:</strong> these cookies remain in your browser during your browser session only, i.e. until you leave the website.</li>
                    <li><strong>Persistent cookies:</strong> these cookies remain in your browser for a set period of time after the browser session (unless deleted by you).</li>
                </ul>

                <p>
                    NeuZenAI does not sell your data to any third parties. Please see our <Link to="/privacy-policy" className="text-[#ff4500] hover:underline">privacy policy</Link> for more details.
                </p>

                <h3>Cookies on this site</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Provider</th>
                            <th>Name</th>
                            <th>Purpose</th>
                            <th>Type</th>
                            <th>Duration</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colSpan="5" className="bg-gray-100 font-bold">Necessary Cookies</td>
                        </tr>
                        <tr>
                            <td>NeuZenAI</td>
                            <td>nai-id</td>
                            <td>Registration Cookie- Encrypted email ID used to identify registered accounts.</td>
                            <td>First party, Persistent</td>
                            <td>1 day or 30 days (if “Remember me” checked)</td>
                        </tr>
                        <tr>
                            <td>NeuZenAI</td>
                            <td>nai_overlay</td>
                            <td>Used to manage display of registration/welcome panels once per session.</td>
                            <td>First party</td>
                            <td>Until end of session</td>
                        </tr>
                        <tr>
                            <td>NeuZenAI</td>
                            <td>nai-cookie-accept</td>
                            <td>Records whether you have accepted the cookie banner.</td>
                            <td>First party</td>
                            <td>Until end of session</td>
                        </tr>
                        <tr>
                            <td>Load balancer</td>
                            <td>nai_lb_node</td>
                            <td>Used to maintain your session across our server infrastructure.</td>
                            <td>First party, Persistent</td>
                            <td>Until end of session</td>
                        </tr>
                        <tr>
                            <td colSpan="5" className="bg-gray-100 font-bold">Analytical/Performance Cookies</td>
                        </tr>
                        <tr>
                            <td>Google Analytics</td>
                            <td>_ga, _gid</td>
                            <td>Google Analytics cookies used to track visitor behavior and measure site performance.</td>
                            <td>First & Third party</td>
                            <td>2 years / 24 hours</td>
                        </tr>
                        <tr>
                            <td>Adobe Analytics</td>
                            <td>_sdsat_landing_page</td>
                            <td>Stores the first page you hit when visiting the site.</td>
                            <td>First party, Session</td>
                            <td>Until end of session</td>
                        </tr>
                        <tr>
                            <td colSpan="5" className="bg-gray-100 font-bold">Marketing & Social Media Cookies</td>
                        </tr>
                        <tr>
                            <td>LinkedIn</td>
                            <td>UserMatchHistory, bcookie</td>
                            <td>Used for identifying the Browser ID and measuring advertising performance.</td>
                            <td>Third party</td>
                            <td>1 year</td>
                        </tr>
                        <tr>
                            <td>Google DoubleClick</td>
                            <td>ide</td>
                            <td>Used to help track users across various portions of the websites for ad performance.</td>
                            <td>Third party</td>
                            <td>2 years</td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <section>
                <h2>Managing cookies on your device</h2>
                <p>
                    You can control and manage cookies using your browser. Please note that removing or blocking cookies can impact your user experience and some functionality may no longer be available.
                </p>

                <h3>Using your browser to control cookies</h3>
                <p>
                    Most browsers allow you to view, manage, delete and block cookies for a website. Be aware that if you delete all cookies then any preferences you have set will be lost. Guidance on how to control cookies for common browsers is linked below.
                </p>
                <ul>
                    <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-[#ff4500] hover:underline">Google Chrome</a></li>
                    <li><a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer" className="text-[#ff4500] hover:underline">Mozilla Firefox</a></li>
                    <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-[#ff4500] hover:underline">MacOS Safari</a></li>
                    <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63491330-51bb-9150-0515-9590496e0c70" target="_blank" rel="noopener noreferrer" className="text-[#ff4500] hover:underline">Microsoft Edge</a></li>
                </ul>
            </section>

            <section className="mt-12 pt-8 border-t border-gray-200">
                <h3>Related content</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link to="/terms-conditions" className="text-[#ff4500] font-semibold hover:underline">Terms & conditions of use</Link>
                    <Link to="/privacy-policy" className="text-[#ff4500] font-semibold hover:underline">Our privacy commitment</Link>
                </div>
            </section>

            <footer className="mt-16 text-sm text-gray-500 border-t pt-8">
                <p>© 2024 - 2026 NeuZenAI. All rights reserved. NeuZenAI refers to the NeuZenAI network and/or one or more of its member firms.</p>
            </footer>
        </div>
    );
};

export default CookiePolicy;
