import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Course, FullInstitutionData } from './types';
import { fullInstitutionData as initialInstitutionData } from './constants';
import { applyInstitutionCourseSave } from './utils/institutionUtils';
import Sidebar, { NavView } from './components/Sidebar';
import { PlatformTourGuide } from './components/PlatformTourGuide';
import { Menu } from 'lucide-react';
import CourseDetailView from './components/CourseDetailView';
import CourseBuilderView from './components/CourseBuilderView';
import LoginView from './components/onboarding/LoginView';
import InstitutionDashboardView from './components/InstitutionDashboardView';
import InstitutionLearnersView from './components/InstitutionLearnersView';
import InstitutionSettingsView from './components/InstitutionSettingsView';
import InstitutionProfileView from './components/InstitutionProfileView';
import InstitutionProfileEditingView from './components/InstitutionProfileEditingView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import DataPolicyView from './components/DataPolicyView';
import TermsOfServiceView from './components/TermsOfServiceView';
import SubscriptionView from './components/SubscriptionView';
import { InstitutionPortalView } from './components/InstitutionPortalView';
import { supabase } from './services/supabaseClient';
import CogniSacraInstitutionalLibraryView from './components/CogniSacraInstitutionalLibraryView';
import { InstitutionAccreditationView } from './components/InstitutionAccreditationView';
import { InstitutionIntegrationsView } from './components/InstitutionIntegrationsView';
import { ScrollDirectionProvider } from './components/motion/MotionScroll';

type OnboardingStep = 'auth' | 'loaded';

const isAutostartRequested = () => {
    try {
        return new URLSearchParams(window.location.search).get('autostart') === '1';
    } catch {
        return false;
    }
};

const App: React.FC = () => {
    const autostart = isAutostartRequested();
    const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>(autostart ? 'loaded' : 'auth');
    const [currentView, setCurrentView] = useState<NavView>('institution-dashboard');
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [editingCourse, setEditingCourse] = useState<Course | null>(null);
    const [institutionData, setInstitutionData] = useState<FullInstitutionData>(() => {
        try {
            const saved = localStorage.getItem('cognisacra_institution_data');
            if (saved) {
                const parsed = JSON.parse(saved);
                const legacyMockIds = new Set([
                    'inst-react-mastery',
                    'inst-ai-ux-design',
                    'inst-upcoming-cloud',
                    'inst-archived-data',
                    'react-mastery',
                    'ai-ethics',
                    'cloud-native',
                    'data-science-python',
                    'intro-cloud',
                ]);
                if (parsed.courses) {
                    parsed.courses = parsed.courses.filter((c: any) => !legacyMockIds.has(c.id));
                }
                if (parsed.programs) {
                    parsed.programs = parsed.programs.filter((p: any) => p.id !== 'prog1' && p.id !== 'prog2');
                }
                if (parsed.analytics) {
                    parsed.analytics.revenueByCourse = [];
                    parsed.analytics.activeCourses = parsed.courses?.length || 0;
                }
                if (parsed.monetization) {
                    parsed.monetization.programBundles = [];
                }
                return parsed;
            }
        } catch (e) {
            // ignore storage errors
        }
        return initialInstitutionData;
    });
    const [institutionSubscriptionPlan, setInstitutionSubscriptionPlan] = useState<string | null>(
        autostart ? 'Institutional Academic Enterprise Plan' : null
    );
    const [bookmarkedCourseIds, setBookmarkedCourseIds] = useState<Set<string>>(new Set());
    const [searchTerm, setSearchTerm] = useState('');
    const [session, setSession] = useState<any>(null);
    const [isTourOpen, setTourOpen] = useState(false);
    const mainContainerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        document.documentElement.classList.add('dark');
    }, []);

    const fetchInstitutionProfile = useCallback(async (userId: string) => {
        try {
            const { data: instData, error: instError } = await supabase
                .from('institutions_data')
                .select('*')
                .eq('id', userId)
                .single();

            if (instData && !instError) {
                setInstitutionData((prev) => ({
                    ...prev,
                    name: instData.name || prev.name,
                    profile: {
                        ...prev.profile,
                        tagline: instData.tagline || prev.profile.tagline,
                        about: instData.about || prev.profile.about,
                        bannerUrl: instData.banner_url || prev.profile.bannerUrl,
                        website: instData.website || prev.profile.website,
                        contact: {
                            email: instData.contact_email || prev.profile.contact.email,
                            phone: instData.contact_phone || prev.profile.contact.phone,
                        },
                    },
                    branding: {
                        ...prev.branding,
                        logoUrl: instData.branding_logo_url || prev.branding.logoUrl,
                        primaryColor: instData.branding_primary_color || prev.branding.primaryColor,
                    },
                    settings: instData.settings || prev.settings,
                    monetization: instData.monetization_settings || prev.monetization,
                }));
            }
        } catch (err) {
            console.error('Institution profile fetch error:', err);
        }
    }, []);

    useEffect(() => {
        supabase.auth
            .getSession()
            .then(({ data }) => {
                const currentSession = data?.session;
                setSession(currentSession);
                if (currentSession) {
                    fetchInstitutionProfile(currentSession.user.id);
                    setOnboardingStep('loaded');
                }
            })
            .catch((err) => {
                console.warn('Supabase initial session fetch error:', err);
            });

        const { data } = supabase.auth.onAuthStateChange((event, nextSession) => {
            setSession(nextSession);
            if (nextSession) {
                fetchInstitutionProfile(nextSession.user.id);
                if (event === 'INITIAL_SESSION') setOnboardingStep('loaded');
            } else if (event === 'SIGNED_OUT') {
                setOnboardingStep(autostart ? 'loaded' : 'auth');
            }
        });

        return () => {
            try {
                data?.subscription?.unsubscribe();
            } catch (e) {
                // ignore
            }
        };
    }, [autostart, fetchInstitutionProfile]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1024) {
                setSidebarOpen(false);
            } else {
                setSidebarOpen(true);
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const persistInstitutionData = useCallback((updatedData: FullInstitutionData) => {
        setInstitutionData(updatedData);
        try {
            localStorage.setItem('cognisacra_institution_data', JSON.stringify(updatedData));
        } catch (e) {
            console.warn('Could not save institution data to localStorage', e);
        }
    }, []);

    const handleLogout = useCallback(async () => {
        try {
            await supabase.auth.signOut();
            localStorage.removeItem('cognisacraRememberMe');
        } catch (e) {
            console.warn('Error signing out:', e);
        }
        setOnboardingStep('auth');
        setCurrentView('institution-dashboard');
        setSelectedCourse(null);
        setEditingCourse(null);
        setInstitutionSubscriptionPlan(null);
    }, []);

    const handleSelectCourse = useCallback((course: Course) => {
        setSelectedCourse(course);
        setCurrentView('course');
    }, []);

    const handleNavigate = useCallback((view: NavView | string) => {
        if (window.innerWidth < 1024) {
            setSidebarOpen(false);
        }
        setCurrentView(view as NavView);
        if (mainContainerRef.current) {
            mainContainerRef.current.scrollTop = 0;
        }
    }, []);

    const handleAuthentication = useCallback(
        (name: string, isNewSignUp: boolean = false) => {
            if (isNewSignUp && name && name.trim()) {
                setInstitutionData((prev) => {
                    const next = { ...prev, name: name.trim() };
                    try {
                        localStorage.setItem('cognisacra_institution_data', JSON.stringify(next));
                    } catch {
                        // ignore
                    }
                    return next;
                });
            }
            if (session?.user) {
                supabase
                    .from('institutions_data')
                    .select('id')
                    .eq('id', session.user.id)
                    .single()
                    .then(({ data }) => {
                        if (!data) {
                            supabase
                                .from('institutions_data')
                                .insert([{ id: session.user.id, name: (isNewSignUp && name) ? name : institutionData.name }])
                                .catch(() => {});
                        }
                    })
                    .catch(() => {});
            }
            setOnboardingStep('loaded');
            setCurrentView('institution-dashboard');
        },
        [institutionData.name, session]
    );

    const handleSelectInstitutionPlan = useCallback((planName: string) => {
        setInstitutionSubscriptionPlan(planName);
    }, []);

    const handleCreateInstitutionCourse = useCallback(() => {
        const newCourse: Course = {
            id: `course-${Date.now()}`,
            title: 'New Institution Course',
            instructor: institutionData.profile.faculty[0]?.name || institutionData.name,
            university: institutionData.name,
            universityLogo: institutionData.branding.logoUrl,
            institutionName: institutionData.name,
            offeredBy: 'institution',
            imageUrl: `https://picsum.photos/seed/${Date.now()}/600/400`,
            progress: 0,
            category: 'New Category',
            description: '',
            isDraft: true,
            modules: [],
            priceType: 'one-time',
            price: 99.99,
            status: 'active',
        };
        setEditingCourse(newCourse);
        setCurrentView('course-builder');
    }, [institutionData]);

    const handleEditCourse = useCallback((course: Course) => {
        setEditingCourse(course);
        setCurrentView('course-builder');
    }, []);

    const handleSaveCourse = useCallback(
        (updatedCourse: Course) => {
            setInstitutionData((prev) => {
                const updatedData = applyInstitutionCourseSave(prev, updatedCourse);
                try {
                    localStorage.setItem('cognisacra_institution_data', JSON.stringify(updatedData));
                } catch (e) {
                    console.warn('Could not save institution course to localStorage', e);
                }
                return updatedData;
            });
            setEditingCourse(null);
            setCurrentView('institution-dashboard');
        },
        []
    );

    const handleSaveInstitutionProfile = useCallback(
        (updatedData: FullInstitutionData) => {
            persistInstitutionData(updatedData);
            setCurrentView('institution-profile');
        },
        [persistInstitutionData]
    );

    const handleToggleBookmark = useCallback((courseId: string) => {
        setBookmarkedCourseIds((prev) => {
            const next = new Set(prev);
            if (next.has(courseId)) {
                next.delete(courseId);
            } else {
                next.add(courseId);
            }
            return next;
        });
    }, []);

    const renderContent = () => {
        switch (currentView) {
            case 'institution-dashboard':
                if (!institutionSubscriptionPlan) {
                    return (
                        <SubscriptionView
                            onSelectPlan={handleSelectInstitutionPlan}
                            title="Choose Your Institution Plan"
                            subtitle="Deploy an accredited institutional platform with automated faculty onboarding, sovereign degree ledger, and LMS sync."
                        />
                    );
                }
                return (
                    <InstitutionDashboardView
                        institutionData={institutionData}
                        onCreateCourse={handleCreateInstitutionCourse}
                        onEditCourse={handleEditCourse}
                        onViewCourse={handleSelectCourse}
                        subscriptionPlan={institutionSubscriptionPlan}
                        onNavigate={handleNavigate}
                    />
                );
            case 'course-builder':
                return editingCourse ? (
                    <CourseBuilderView
                        initialCourse={editingCourse}
                        onSave={handleSaveCourse}
                        onBack={() => setCurrentView('institution-dashboard')}
                        userRole="institution"
                        faculty={institutionData.profile.faculty}
                    />
                ) : (
                    <InstitutionDashboardView
                        institutionData={institutionData}
                        onCreateCourse={handleCreateInstitutionCourse}
                        onEditCourse={handleEditCourse}
                        onViewCourse={handleSelectCourse}
                        subscriptionPlan={institutionSubscriptionPlan}
                        onNavigate={handleNavigate}
                    />
                );
            case 'course':
                return selectedCourse ? (
                    <CourseDetailView
                        course={selectedCourse}
                        onBack={() => setCurrentView('institution-dashboard')}
                        allCourses={institutionData.courses}
                        onSelectCourse={handleSelectCourse}
                        bookmarkedCourseIds={bookmarkedCourseIds}
                        onToggleBookmark={handleToggleBookmark}
                    />
                ) : (
                    <InstitutionDashboardView
                        institutionData={institutionData}
                        onCreateCourse={handleCreateInstitutionCourse}
                        onEditCourse={handleEditCourse}
                        onViewCourse={handleSelectCourse}
                        subscriptionPlan={institutionSubscriptionPlan}
                        onNavigate={handleNavigate}
                    />
                );
            case 'institution-accreditation':
                return <InstitutionAccreditationView institutionData={institutionData} />;
            case 'institution-learners':
                return (
                    <InstitutionLearnersView
                        institutionData={institutionData}
                        setInstitutionData={persistInstitutionData as React.Dispatch<React.SetStateAction<FullInstitutionData>>}
                    />
                );
            case 'institution-settings':
                return <InstitutionSettingsView institutionData={institutionData} onSave={persistInstitutionData} />;
            case 'institution-integrations':
                return <InstitutionIntegrationsView />;
            case 'institution-profile':
                return (
                    <InstitutionProfileView
                        institutionData={institutionData}
                        onNavigate={() => setCurrentView('institution-profile-editing')}
                        onSelectCourse={handleSelectCourse}
                    />
                );
            case 'institution-profile-editing':
                return (
                    <InstitutionProfileEditingView
                        institutionData={institutionData}
                        onChange={(updated) => setInstitutionData(updated)}
                        onSave={handleSaveInstitutionProfile}
                        onBack={() => setCurrentView('institution-profile')}
                    />
                );
            case 'institution-portal':
                return <InstitutionPortalView institutionData={institutionData} />;
            case 'library':
                return <CogniSacraInstitutionalLibraryView />;
            case 'about':
                return <AboutView />;
            case 'contact':
                return <ContactView />;
            case 'data-policy':
                return <DataPolicyView />;
            case 'terms-of-service':
                return <TermsOfServiceView />;
            default:
                return (
                    <InstitutionDashboardView
                        institutionData={institutionData}
                        onCreateCourse={handleCreateInstitutionCourse}
                        onEditCourse={handleEditCourse}
                        onViewCourse={handleSelectCourse}
                        subscriptionPlan={institutionSubscriptionPlan}
                        onNavigate={handleNavigate}
                    />
                );
        }
    };

    if (onboardingStep !== 'loaded') {
        return (
            <ScrollDirectionProvider>
                <div className="bg-[#08090A] min-h-screen flex items-center justify-center">
                    <LoginView onAuthenticated={handleAuthentication} />
                </div>
            </ScrollDirectionProvider>
        );
    }

    return (
        <div className="min-h-screen bg-[#08090A] text-[#F3F4F6]">
            <div className="h-screen w-full overflow-hidden bg-[#08090A] text-[#F3F4F6] flex text-base">
                {isSidebarOpen && (
                    <div
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 lg:hidden"
                        aria-hidden="true"
                    />
                )}

                <div
                    className={`fixed inset-y-0 left-0 z-50 lg:static lg:relative lg:z-50 lg:h-full lg:flex-shrink-0 transition-transform duration-300 ease-in-out ${
                        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:w-20 lg:translate-x-0'
                    }`}
                >
                    <Sidebar
                        isOpen={isSidebarOpen}
                        onNavigate={handleNavigate}
                        currentView={currentView}
                        setSidebarOpen={setSidebarOpen}
                        institutionName={institutionData.name}
                        institutionLogo={institutionData.branding.logoUrl}
                        searchTerm={searchTerm}
                        onSearchChange={setSearchTerm}
                        onLogout={handleLogout}
                        onNavigateToProfile={() => handleNavigate('institution-profile')}
                        onNavigateToSettings={() => handleNavigate('institution-settings')}
                        onOpenTour={() => setTourOpen(true)}
                    />
                </div>

                <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden relative z-0">
                    {/* Mobile Top Strip */}
                    <div className="lg:hidden flex items-center justify-between px-4 py-2.5 bg-[#0B0E14] border-b border-zinc-800 text-white">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="p-2 rounded-xl bg-[#182130] border border-zinc-700 text-zinc-200 hover:text-white shadow-md cursor-pointer"
                            aria-label="Open navigation menu"
                        >
                            <Menu size={18} />
                        </button>
                        <div className="flex items-center gap-2">
                            <img src="/cogni-sacra.jpeg" alt="CogniSacra" className="w-6 h-6 rounded-md object-contain border border-zinc-700" />
                            <div className="font-mono font-bold text-xs tracking-wider text-white">CogniSacra</div>
                        </div>
                        <button
                            onClick={() => setTourOpen(true)}
                            className="px-3 py-1.5 rounded-xl bg-[#182130] border border-zinc-700 text-emerald-300 text-xs font-mono font-bold shadow-md cursor-pointer"
                        >
                            Tour
                        </button>
                    </div>

                    <main ref={mainContainerRef} className="flex-1 overflow-y-auto w-full px-3 sm:px-6 lg:px-8 py-5">
                        <div className="w-full pb-10">{renderContent()}</div>
                    </main>
                </div>

                <PlatformTourGuide isOpen={isTourOpen} onClose={() => setTourOpen(false)} />
            </div>
        </div>
    );
};

export default App;
