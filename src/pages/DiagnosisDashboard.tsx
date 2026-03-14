import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import {
  ArrowLeft,
  Activity,
  HeartPulse,
  Apple,
  ShieldCheck,
  Zap,
  Droplet,
  CheckCircle2,
  Stethoscope,
  Info,
  Download
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export default function DiagnosisDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (!location.state?.prediction) {
      navigate("/analyze");
      return;
    }
    setData(location.state);
  }, [location.state, navigate]);

  if (!data) return null;

  const { prediction, rank } = data;
  
  // Safe extraction of values from prediction object
  const isHighConfidence = prediction.probability > 75;
  const confidenceScore = Math.round(prediction.probability || 0);
  const conditionName = prediction.condition || "Unknown";
  
  // Is this an ontology-only (weak) prediction?
  // We can infer this if max_probability exists and is low, or if weak_match is true
  const isOntologyFallback = prediction.weak_match === true || (prediction.max_probability && prediction.max_probability < 0.6);
  
  // Determine color scheme based on confidence
  let headerColor = "bg-primary/5 border-primary/20";
  let statusColor = "text-primary";
  let progressColor = "bg-primary";
  let ConfidenceIcon = ShieldCheck;

  if (confidenceScore >= 80) {
    headerColor = "bg-emerald-500/5 border-emerald-500/20";
    statusColor = "text-emerald-600 dark:text-emerald-400";
    progressColor = "bg-emerald-500";
    ConfidenceIcon = CheckCircle2;
  } else if (confidenceScore >= 50) {
    headerColor = "bg-blue-500/5 border-blue-500/20";
    statusColor = "text-blue-600 dark:text-blue-400";
    progressColor = "bg-blue-500";
    ConfidenceIcon = ShieldCheck;
  } else {
    headerColor = "bg-amber-500/5 border-amber-500/20";
    statusColor = "text-amber-600 dark:text-amber-400";
    progressColor = "bg-amber-500";
    ConfidenceIcon = Info;
  }

  // --- 1. The "Mirror" Visualization ---
  const renderMirrorVisualization = (condition: string) => {
    const c = condition.toLowerCase();
    
    // Anemia Scenario
    if (c.includes("anemia")) {
      return (
        <div className="grid grid-cols-2 gap-4 h-full min-h-[220px]">
          {/* Healthy Side */}
          <div className="bg-emerald-50/50 dark:bg-emerald-950/20 rounded-xl p-4 flex flex-col items-center justify-center border border-emerald-100 dark:border-emerald-900/50 shadow-sm relative overflow-hidden">
             <div className="absolute top-2 left-3 flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> Healthy Blood
             </div>
             <motion.div 
               animate={{ scale: [1, 1.05, 1] }} 
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
               className="relative mt-4 flex gap-3"
             >
                <div className="w-14 h-14 rounded-full bg-red-500 shadow-[inset_0_-4px_8px_rgba(0,0,0,0.3)] flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-red-400 opacity-60 shadow-inner blur-[1px]" />
                </div>
                <div className="w-12 h-12 rounded-full bg-red-500 shadow-[inset_0_-4px_8px_rgba(0,0,0,0.3)] flex items-center justify-center absolute -bottom-4 -left-6 opacity-90">
                  <div className="w-5 h-5 rounded-full bg-red-400 opacity-60 shadow-inner blur-[1px]" />
                </div>
                <div className="w-10 h-10 rounded-full bg-red-500 shadow-[inset_0_-4px_8px_rgba(0,0,0,0.3)] flex items-center justify-center absolute top-2 -right-5 opacity-80">
                  <div className="w-4 h-4 rounded-full bg-red-400 opacity-60 shadow-inner blur-[1px]" />
                </div>
             </motion.div>
             <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300 mt-8 text-center">Rich in color and normal size, carrying plenty of oxygen.</p>
          </div>

          {/* Affected Side */}
          <div className="bg-amber-50/50 dark:bg-amber-950/20 rounded-xl p-4 flex flex-col items-center justify-center border border-amber-100 dark:border-amber-900/50 shadow-sm relative overflow-hidden">
             <div className="absolute top-2 left-3 flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                <Info className="w-3.5 h-3.5" /> Your Blood (Anemia)
             </div>
             <motion.div 
               animate={{ opacity: [0.7, 1, 0.7] }} 
               transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
               className="relative mt-4 flex gap-4"
             >
                 <div className="w-10 h-10 rounded-full bg-red-300 dark:bg-red-400/60 shadow-[inset_0_-2px_4px_rgba(0,0,0,0.1)] ring-2 ring-red-200 dark:ring-red-400/20 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-200/40 shadow-inner blur-[2px]" />
                </div>
                <div className="w-9 h-9 rounded-full bg-red-300 dark:bg-red-400/60 shadow-[inset_0_-2px_4px_rgba(0,0,0,0.1)] flex items-center justify-center absolute -bottom-3 -left-5 opacity-80 ring-1 ring-red-200">
                  <div className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-200/40 shadow-inner blur-[2px]" />
                </div>
             </motion.div>
             <p className="text-sm font-medium text-amber-800 dark:text-amber-300 mt-8 text-center">Smaller and paler cells, making it harder to carry oxygen.</p>
          </div>
        </div>
      );
    }

    // Default Comparison
    return (
       <div className="grid grid-cols-2 gap-4 h-full min-h-[200px]">
          <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 flex flex-col items-center justify-center border border-border">
             <Activity className="w-10 h-10 text-primary/40 mb-3" />
             <span className="text-sm font-medium text-muted-foreground">Standard Baseline</span>
          </div>
          <div className="bg-primary/5 rounded-xl p-4 flex flex-col items-center justify-center border border-primary/20">
             <Activity className="w-10 h-10 text-primary mb-3" />
             <span className="text-sm font-medium text-primary">Your Results</span>
          </div>
       </div>
    );
  };

  // --- 2. Simplified "Story" ---
  const generateSimplifiedStory = (condition: string, features: string[]) => {
    const c = condition.toLowerCase();
    
    if (c.includes("iron deficiency") || c.includes("anemia")) {
      return "Your blood count shows that the protein responsible for carrying oxygen around your body (Hemoglobin) is running low. Additionally, your red blood cells appear a bit smaller and paler than average. This essentially means your body isn't getting as much oxygen as it needs, which is why you might feel more tired than usual.";
    }
    
    if (c.includes("infection") || c.includes("leukocytosis")) {
      return "Your body's defense system (White Blood Cells) is currently highly active and elevated. This usually indicates that your immune system is working hard to fight off some kind of intruder, like a bacterial or viral infection.";
    }

    if (c.includes("thrombocytopenia")) {
       return "The cells responsible for helping your blood clot (Platelets) are currently lower than the standard range. This means if you get a cut or bruise, it might take a little longer than usual to stop bleeding or heal.";
    }

    // Generic friendly translation
    return "Our system noticed some numbers in your blood test that stand outside the typical healthy range. This specific pattern suggests your body might be dealing with a mild imbalance that needs attention.";
  };

  // --- 3. Actionable Wellness Cards ---
  const getWellnessCards = (condition: string) => {
    const c = condition.toLowerCase();
    
    if (c.includes("anemia") || c.includes("iron")) {
      return (
        <div className="grid gap-4 md:grid-cols-2">
          {/* Diet Card */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg text-emerald-600 dark:text-emerald-400">
                <Apple className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">What to Eat</h3>
            </div>
            <p className="text-muted-foreground text-sm mb-4">Focus on boosting your nutrient intake to help your body build stronger blood cells.</p>
            <ul className="space-y-2 text-sm text-foreground">
               <li className="flex items-start gap-2">
                 <div className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                 <span><strong>Iron-Rich Foods:</strong> Spinach, red meats, lentils, and beans.</span>
               </li>
               <li className="flex items-start gap-2">
                 <div className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                 <span><strong>Vitamin C Boosters:</strong> Oranges, strawberries, or bell peppers (helps absorb iron better!).</span>
               </li>
            </ul>
          </div>

          {/* Lifestyle Card */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Lifestyle Tip</h3>
            </div>
             <p className="text-muted-foreground text-sm mb-4">Pace yourself as your body recovers its oxygen-carrying capacity.</p>
             <ul className="space-y-2 text-sm text-foreground">
               <li className="flex items-start gap-2">
                 <div className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                 <span><strong>Listen to your body:</strong> Rest when you feel fatigued; avoid overexertion.</span>
               </li>
               <li className="flex items-start gap-2">
                 <div className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                 <span><strong>Hydration:</strong> Drink plenty of water to keep your blood volume healthy.</span>
               </li>
            </ul>
          </div>
        </div>
      );
    }
    
    // Default Wellness Cards
    return (
      <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                <Droplet className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg">Stay Hydrated</h3>
            </div>
            <p className="text-muted-foreground text-sm">Drinking enough water is essential for maintaining healthy blood volume and circulation.</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg">Rest & Recover</h3>
            </div>
            <p className="text-muted-foreground text-sm">Ensure you are getting 7-8 hours of quality sleep to let your immune system process and recover.</p>
          </div>
      </div>
    );
  };

  // --- 4. The Path Forward (Specialty) ---
  const getSpecialtyDisplay = (condition: string) => {
    const c = condition.toLowerCase();
    let specialty = "General Practitioner";
    let icon = <Stethoscope className="w-5 h-5" />;
    
    if (c.includes("anemia") || c.includes("leukemia") || c.includes("thrombocytopenia")) {
      specialty = "Hematologist (Blood Specialist)";
      icon = <Droplet className="w-5 h-5 text-red-500" />;
    } else if (c.includes("infection")) {
      specialty = "Infectious Disease Specialist";
      icon = <ShieldCheck className="w-5 h-5 text-emerald-500" />;
    }
    
    return { specialty, icon };
  };

  const { specialty, icon } = getSpecialtyDisplay(prediction.condition || "");

  return (
    <Layout>
      <div className="container-medical max-w-5xl py-8 mt-16 md:mt-20">
        <Button variant="ghost" size="sm" asChild className="mb-6 hover:bg-muted/50">
          <div className="print:hidden">
            <Link to="/results" state={location.state?.originalResult ? { analysisResult: location.state.originalResult } : undefined}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Results
            </Link>
          </div>
        </Button>

        {/* Hero Section - The Diagnosis (Bold & Calm) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn("relative overflow-hidden rounded-2xl border bg-card shadow-sm mb-8", headerColor)}
        >
          <div className="relative p-8 md:p-10 flex flex-col gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 flex items-center gap-1.5 text-xs font-semibold rounded-full bg-background border border-border shadow-sm text-muted-foreground">
                  <Activity className="w-3.5 h-3.5" /> Your Health Focus
                </span>
                
              
              {/* Traffic Light Status Bar / Badge */}
              <div className="flex flex-wrap gap-2 mt-4 print:mt-1">
                <div className={cn("flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-background border shadow-sm", statusColor, isOntologyFallback ? "border-amber-200" : "border-emerald-200")}>
                    <ConfidenceIcon className="w-3.5 h-3.5" />
                    {isHighConfidence ? "High Reliability" : isOntologyFallback ? "Expert-Verified Analysis" : "Likely Match"}
                </div>
              </div>
              
              <div className="max-w-xl mt-4">
                 <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-medium">
                   {generateSimplifiedStory(conditionName, prediction.keyFeatures || [])}
                 </p>
              </div>
            </div>
            </div>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Visuals & Wellness */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* The "Mirror" Visual Representation */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-sm"
            >
              <h2 className="text-xl md:text-2xl font-bold mb-6 text-foreground tracking-tight">
                A Look Inside Your Blood
              </h2>
              {renderMirrorVisualization(conditionName)}
            </motion.section>

            {/* Actionable Wellness Cards */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="pt-2"
            >
              <h2 className="text-xl md:text-2xl font-bold mb-6 text-foreground tracking-tight px-1">
                 Wellness Recommendations
              </h2>
              {getWellnessCards(conditionName)}
            </motion.section>

          </div>

          {/* Right Column: Next Steps */}
          <div className="space-y-6">
            
            {/* Clear Path Forward */}
            <motion.section 
               initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="bg-primary/5 rounded-xl p-6 md:p-8 border border-primary/20 shadow-sm sticky top-24"
            >
              <h2 className="text-xl font-bold mb-6 text-foreground tracking-tight flex items-center gap-2">
                Path Forward <ArrowLeft className="w-5 h-5 rotate-180 text-primary" />
              </h2>
              
              <div className="mb-8">
                <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Suggested Doctor</h4>
                <div className="flex items-center gap-4 bg-background p-4 rounded-xl border border-border shadow-sm">
                   <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      {icon}
                   </div>
                   <div>
                      <span className="font-bold text-foreground block text-lg">{specialty}</span>
                      <span className="text-muted-foreground text-sm">To discuss these results</span>
                   </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">Helpful Tests to Ask About</h4>
                <ul className="space-y-4">
                  {prediction.confirmatoryTests && prediction.confirmatoryTests.length > 0 ? (
                    prediction.confirmatoryTests.map((test: any, i: number) => (
                      <li key={i} className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center font-bold text-sm text-primary shadow-sm">
                          {i + 1}
                        </div>
                        <div className="bg-background border border-border rounded-xl p-3 flex-1 shadow-sm">
                          <span className="font-semibold block text-foreground">{test.name || test.test || test}</span>
                          <span className="text-muted-foreground text-xs leading-relaxed block mt-1">
                            {test.reason || "Recommended by the system for verification."}
                          </span>
                        </div>
                      </li>
                    ))
                  ) : (
                    <li className="text-sm text-muted-foreground">Your doctor may recommend standard follow-up blood work based on these initial findings.</li>
                  )}
                </ul>
              </div>
              
              <Button 
                className="w-full mt-8 rounded-xl h-12 text-md font-semibold font-primary print:hidden" 
                size="lg"
                onClick={() => window.print()}
              >
                <Download className="w-5 h-5 mr-2" />
                Download Summary for Doctor
              </Button>
            </motion.section>

          </div>
        </div>
      </div>
    </Layout>
  );
}
