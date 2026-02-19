import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Eye, Brain, ArrowRight, CheckCircle2, Shield, Zap, Globe, Sparkle, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import './Products.css';
import './ProductsMobile.css';
import '../styles/MobileResponsive.css';
import { updateMetaTags } from '../utils/seo';

const Products = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
        updateMetaTags({
            title: "AI Products & Platforms",
            description: "Explore NeuzenAI's suite of AI products: FluxAI, LensAI, NvisionAI, and SwassAI. Innovative solutions for marketing modeling, computer vision, and data labeling.",
            url: "https://neuzenai.com/products",
        });
    }, []);

    const productsData = [
        {
            id: 1,
            name: "FluxAI",
            tagline: "Marketing Mix Modeling & Budget Optimization Platform",
            description: <>FluxAI is a <span style={{ color: '#ff4500' }}>marketing mix modeling (MMM)</span> platform that shows which channels and campaigns drive real <span style={{ color: '#ff4500' }}>revenue</span>, so marketing and finance teams can optimize spend with <span style={{ color: '#ff4500' }}>confidence</span>.</>,
            icon: <Zap className="w-8 h-8 text-white" />,
            image: "/fluxai.png",
            features: ["Incrementality Analysis", "Budget Attribution", "ROI Forecasting", "Performance Tracking"],
            capabilities: [
                { title: "Incrementality & attribution analysis", desc: "Measure the true impact of every channel beyond last‑click attribution." },
                { title: "Budget scenario planning", desc: "Run \"what‑if\" simulations to forecast ROI before reallocating spend." },
                { title: "Always‑on performance tracking", desc: "Monitor KPIs in real time and receive recommendations to maximize ROAS." }
            ],
            whoItIsFor: "Growth marketers, CMOs, and finance teams managing multi‑channel advertising budgets who need transparent, data‑driven allocation decisions.",
            link: "https://fluxai.neuzenai.com/login",
            isExternal: true
        },
        {
            id: 2,
            name: "LensAI",
            tagline: "AI‑Powered Recruiting & Resume Screening Platform",
            description: <>LensAI automates <span style={{ color: '#ff4500' }}>resume parsing</span>, candidate ranking, and outreach so recruiting teams cut manual screening time from <span style={{ color: '#ff4500' }}>50+ hours to minutes</span> per role.</>,
            icon: <Eye className="w-8 h-8 text-white" />,
            image: "/lensai.png",
            features: ["Intelligent Parsing", "Candidate Ranking", "Personalized Outreach", "Interview Scheduling"],
            capabilities: [
                { title: "Intelligent resume parsing", desc: "Extracts skills, experience, and education from hundreds of CVs automatically." },
                { title: "AI candidate ranking", desc: "Scores applicants against job requirements and surfaces the strongest fits first." },
                { title: "One‑click outreach & scheduling", desc: "Send personalized messages and book interviews without switching tools." }
            ],
            whoItIsFor: "Talent acquisition teams, HR departments, and recruitment agencies handling high‑volume hiring or hard‑to‑fill technical roles.",
            link: "https://lens.neuzenai.com/",
            isExternal: true
        },
        {
            id: 3,
            name: "NvisionAI",
            tagline: "Computer Vision for Defect Detection & Quality Inspection",
            description: <>NvisionAI uses <span style={{ color: '#ff4500' }}>deep‑learning computer vision</span> to detect manufacturing defects, product damage, and <span style={{ color: '#ff4500' }}>quality issues</span> in real time from images or video.</>,
            icon: <Brain className="w-8 h-8 text-white" />,
            image: "/nvisionai-img1.png",
            features: ["Defect Identification", "Visual Inspection", "Real-time Dashboards", "Cost Estimation"],
            capabilities: [
                { title: "Automated visual inspection", desc: "Identifies scratches, dents, misalignments, and other defects on production lines." },
                { title: "Real‑time alerts & dashboards", desc: "Flags issues as they occur so quality teams can intervene immediately." },
                { title: "Damage cost estimation", desc: "Assesses severity and provides repair or replacement cost guidance." }
            ],
            whoItIsFor: "Manufacturing quality control teams, insurance claims assessors, automotive inspectors, and logistics operators who need scalable, consistent defect detection.",
            link: "https://nvision.neuzenai.com/",
            isExternal: true
        },
        {
            id: 4,
            name: "SwassAI",
            tagline: "Medical Imaging AI for Diagnostic Support",
            description: <>SwassAI assists <span style={{ color: '#ff4500' }}>radiologists and clinicians</span> with AI‑powered screening for Tuberculosis, Breast Cancer, and other conditions using <span style={{ color: '#ff4500' }}>chest X‑rays and mammograms</span>.</>,
            icon: <BarChart className="w-8 h-8 text-white" />,
            image: "/swassai.png",
            features: ["Healthcare Insights", "Image Analysis", "Medical Accuracy", "Diagnostic Reporting"],
            capabilities: [
                { title: "Automated region‑of‑interest highlighting", desc: "Flags suspicious areas on medical images to reduce missed findings." },
                { title: "Structured diagnostic reports", desc: "Generates clinician‑ready reports with findings, suggested precautions, and next‑step recommendations." },
                { title: "Audit trail & clinician collaboration", desc: "Doctors can add observations, approve AI suggestions, and maintain full control over final diagnoses." }
            ],
            whoItIsFor: "Hospitals, diagnostic imaging centers, teleradiology providers, and public health screening programs aiming to increase throughput and diagnostic consistency.",
            link: "https://swass.neuzenai.com/",
            isExternal: true
        }
    ];

    return (
        <div className="products-page w-full bg-white overflow-x-hidden">

            {/* ------------------- HERO SECTION ------------------- */}
            <section className="products-hero-split">
                <div className="products-hero-left">
                    <div className="products-hero-content-left slide-up-animated">
                        <h1 className="products-hero-love-text">
                            Next-Gen <br></br>AI Products<br />
                            <span className="orange-bar"></span>
                        </h1>
                    </div>
                </div>
                <div className="products-hero-right">
                    <div className="products-hero-content-right slide-up-animated delay-2">
                        <h2 className="products-hero-title-right">Products</h2>
                        <p className="products-hero-subtitle-right">
                            At NeuZenAI, we develop products that redefine what's possible with cutting-edge intelligence.
                        </p>
                    </div>
                </div>

            </section>


            {/* ------------------- PRODUCTS ZIG-ZAG LIST ------------------- */}
            <section className="pt-24 pb-60 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">

                    <div className="text-center mb-24">
                        <h2 className="text-4xl font-bold mb-6" style={{ color: '#ff4500' }}>Explore Our Products</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Browse through our innovative AI solutions tailored for modern enterprises.
                        </p>
                        <br></br>
                    </div>

                    <div className="product-showcase-container">
                        {productsData.map((product, index) => {
                            const isOrange = index % 2 === 0;
                            const accentColor = isOrange ? 'orange' : 'green';

                            return (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.6, ease: "easeOut" }}
                                    className={`bento-product-card ${accentColor}`}
                                >
                                    <div className="bento-grid">
                                        {/* Left Column: Essential Info */}
                                        <div className="bento-main-info">
                                            <h3 className="bento-title">
                                                {product.name.replace('AI', '')}
                                                <span style={{ color: '#ff4500' }}>AI</span>
                                            </h3>

                                            <div className="flex items-center gap-4">
                                                <span className="bento-tagline">{product.tagline}</span>
                                            </div>

                                            <p className="bento-description">
                                                {product.description}
                                            </p>

                                            <div className="mt-4">
                                                <h4 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#ff4500' }}>Key Capabilities</h4>
                                                <div className="bento-capabilities">
                                                    {product.capabilities.map((cap, idx) => (
                                                        <div key={idx} className="capability-mini-card">
                                                            <p className="capability-mini-title">{cap.title}</p>
                                                            <p className="capability-mini-desc">{cap.desc}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="bento-cta-row mt-6">
                                                {product.isExternal ? (
                                                    <a
                                                        href={product.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className={`explore-product-btn ${!isOrange ? 'green' : ''}`}
                                                    >
                                                        <span>Explore More</span>
                                                        <ArrowRight className="arrow-icon w-5 h-5" />
                                                    </a>
                                                ) : (
                                                    <Link to={product.link} className={`explore-product-btn ${!isOrange ? 'green' : ''}`}>
                                                        <span>Explore More</span>
                                                        <ArrowRight className="arrow-icon w-5 h-5" />
                                                    </Link>
                                                )}
                                            </div>
                                        </div>

                                        {/* Right Column: Visuals & CTA */}
                                        <div className="bento-visual-side">
                                            <div className="bento-image-wrapper">
                                                {/* Decorative background elements */}
                                                <div className={`absolute top-0 right-0 w-32 h-32 bg-${accentColor}-500/5 rounded-full blur-3xl`}></div>
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    loading="lazy"
                                                />
                                            </div>

                                            <div className="bento-features-row">
                                                {product.features.map((feature, idx) => (
                                                    <span key={idx} className="bento-feature-pill">
                                                        {feature}
                                                    </span>
                                                ))}
                                            </div>

                                            {product.whoItIsFor && (
                                                <div className="bento-audience-box">
                                                    <Users size={24} className="bento-audience-icon" />
                                                    <div className="flex-1">
                                                        <span className="bento-audience-label" style={{ color: '#ff4500' }}>WHO IT'S FOR</span>
                                                        <p className="bento-audience-text">{product.whoItIsFor}</p>
                                                    </div>
                                                </div>
                                            )}

                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>
            <br></br>

            <br />
            {/* ------------------- WHY CHOOSE US ------------------- */}
            <section className="pt-20 pb-40 bg-[#f9fafb] relative overflow-hidden">
                <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#ff4500 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold" style={{ color: '#ff4500' }}>Why Choose NeuZenAI?</h2>
                    </div>
                    <br></br>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Card 1: Enterprise Security */}
                        <div className="why-choose-card">
                            <div className="why-choose-card-content">
                                <div className="w-14 h-14 bg-[#ff4500]/10 rounded-2xl flex items-center justify-center mb-6 text-[#ff4500]">
                                    <Shield className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-[#ff4500] mb-6">Enterprise Security</h3>
                                <p className="text-gray-600 text-md">Built with the highest standards of data protection and privacy compliance for peace of mind.</p>
                            </div>
                        </div>

                        {/* Card 2: High Performance */}
                        <div className="why-choose-card">
                            <div className="why-choose-card-content">
                                <div className="w-14 h-14 bg-[#ff4500]/10 rounded-2xl flex items-center justify-center mb-6 text-[#ff4500]">
                                    <Zap className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-[#ff4500] mb-6">High Performance</h3>
                                <p className="text-gray-600 text-md">Lightning-fast processing ensuring real-time insights when you need them most.</p>
                            </div>
                        </div>

                        {/* Card 3: Global Scale */}
                        <div className="why-choose-card">
                            <div className="why-choose-card-content">
                                <div className="w-14 h-14 bg-[#ff4500]/10 rounded-2xl flex items-center justify-center mb-6 text-[#ff4500]">
                                    <Globe className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-[#ff4500] mb-6">Global Scale</h3>
                                <p className="text-gray-600 text-md">Infrastructure designed to scale effortlessly with your growing business demands.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Get in Touch Section */}
            <section className="careers-final-cta">
                <div className="cta-overlay-gradient"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <h2 className="cta-heading-large text-[#ffffff]">
                            Know More About Our  <br className="hidden md:block" />Products
                        </h2>
                        <Link to="/contact" className="cta-contact-btn">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>



        </div>
    );
};

export default Products;