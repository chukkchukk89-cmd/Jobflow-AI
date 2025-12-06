
import React, { useState, useEffect } from 'react';
import { Job, UserProfile, LearningInsight } from '../types';
import { generateLearningInsights } from '../services/geminiService';
import { BrainCircuit, TrendingUp, BookOpen, AlertTriangle, Lightbulb, RefreshCcw, Trophy, Target, Zap, Ghost, Clock, BarChart } from 'lucide-react';

interface InsightsEngineProps {
    jobs: Job[];
    profile: UserProfile;
}

const InsightsEngine: React.FC<InsightsEngineProps> = ({ jobs, profile }) => {
    const [insights, setInsights] = useState<LearningInsight | null>(null);
    const [loading, setLoading] = useState(false);

    const runAnalysis = async () => {
        setLoading(true);
        try {
            const data = await generateLearningInsights(jobs, profile);
            setInsights(data);
        } catch (error) {
            console.error("Analysis failed", error);
        } finally {
            setLoading(false);
        }
    };

    // Run initial analysis if no data
    useEffect(() => {
        if (!insights && jobs.length > 0) {
            runAnalysis();
        }
    }, []);

    return (
        <div className="h-full overflow-y-auto p-6 lg:p-10 bg-background">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <BrainCircuit className="w-8 h-8 text-accent" />
                            Pattern Learning
                        </h1>
                        <p className="text-zinc-400">AI-driven reinforcement learning from your job hunt history.</p>
                    </div>
                    <button 
                        onClick={runAnalysis}
                        disabled={loading}
                        className={`px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-all ${
                            loading ? 'bg-zinc-800 text-zinc-500' : 'bg-accent hover:bg-accent/90 text-black shadow-lg shadow-accent/25'
                        }`}
                    >
                        <RefreshCcw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                        {loading ? 'Analyzing Patterns...' : 'Refresh Insights'}
                    </button>
                </div>

                {!insights && !loading && (
                    <div className="text-center py-20 border border-dashed border-zinc-800 rounded-2xl">
                        <Lightbulb className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                        <p className="text-zinc-500">No analysis data yet. Click refresh to start learning.</p>
                    </div>
                )}

                {insights && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        
                        {/* Callback Probability Engine */}
                        {insights.optimizationStrategy && (
                             <div className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-indigo-950/30 border border-indigo-500/20 rounded-2xl p-6 relative overflow-hidden">
                                 <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                                 
                                 <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 relative z-10">
                                     <Zap className="w-5 h-5 text-indigo-400" />
                                     Callback Probability Engine
                                 </h3>

                                 <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative z-10">
                                     {/* Win Rate */}
                                     <div className="bg-zinc-950/50 border border-zinc-800 rounded-xl p-4 text-center">
                                         <div className="text-xs font-bold text-zinc-500 uppercase mb-2">Estimated Win Rate</div>
                                         <div className="text-3xl font-bold text-white mb-1">{insights.optimizationStrategy.overallWinRate}%</div>
                                         <div className="text-xs text-indigo-400">Probability of Interview</div>
                                     </div>

                                     {/* Best Time */}
                                     <div className="bg-zinc-950/50 border border-zinc-800 rounded-xl p-4">
                                         <div className="text-xs font-bold text-zinc-500 uppercase mb-2 flex items-center gap-2">
                                             <Clock className="w-3 h-3" /> Best Time to Apply
                                         </div>
                                         <div className="text-lg font-bold text-white leading-tight">{insights.optimizationStrategy.bestTimeWindow}</div>
                                         <p className="text-[10px] text-zinc-400 mt-2">Based on historical callback latency.</p>
                                     </div>

                                     {/* Source Efficiency */}
                                     <div className="bg-zinc-950/50 border border-zinc-800 rounded-xl p-4 lg:col-span-2">
                                         <div className="text-xs font-bold text-zinc-500 uppercase mb-3 flex items-center gap-2">
                                             <BarChart className="w-3 h-3" /> Source Efficiency
                                         </div>
                                         <div className="space-y-2">
                                             {insights.optimizationStrategy.sourceEffectiveness.map((src, i) => (
                                                 <div key={i} className="flex items-center gap-3">
                                                     <span className="text-xs text-zinc-300 w-20 truncate">{src.source}</span>
                                                     <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                                                         <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: `${Math.min(src.rate * 2, 100)}%` }}></div>
                                                     </div>
                                                     <span className="text-xs font-mono text-zinc-400">{src.rate}%</span>
                                                 </div>
                                             ))}
                                         </div>
                                     </div>
                                 </div>
                                 
                                 {/* Strategic Advice */}
                                 <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                                     <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-4">
                                         <h4 className="font-bold text-indigo-300 text-sm uppercase mb-2">Content Strategy</h4>
                                         <p className="text-sm text-indigo-100">{insights.optimizationStrategy.contentStrategy}</p>
                                     </div>
                                     <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
                                         <h4 className="font-bold text-red-400 text-sm uppercase mb-2 flex items-center gap-2">
                                            <Ghost className="w-4 h-4" /> Ghosting Risk
                                         </h4>
                                         <div className="flex flex-wrap gap-2">
                                             {insights.optimizationStrategy.ghostingRiskFactors.map((risk, i) => (
                                                 <span key={i} className="px-2 py-1 bg-red-500/10 rounded text-[10px] text-red-300 uppercase tracking-wide font-bold">
                                                     {risk}
                                                 </span>
                                             ))}
                                         </div>
                                     </div>
                                 </div>
                             </div>
                        )}

                        {/* Section 1: Behavioral Drift & Strategy */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="bg-surface border border-zinc-800 rounded-2xl p-6">
                                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                    <Target className="w-5 h-5 text-primary" />
                                    Strategy Evolution
                                </h3>
                                <div className="space-y-4">
                                    {insights.behaviorTrends.length === 0 && <p className="text-zinc-500 italic">No significant behavioral changes detected.</p>}
                                    {insights.behaviorTrends.map((trend, idx) => (
                                        <div key={idx} className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${
                                                    trend.type === 'warning' ? 'bg-yellow-500/20 text-yellow-500' : 
                                                    trend.type === 'positive' ? 'bg-green-500/20 text-green-500' : 'bg-blue-500/20 text-blue-500'
                                                }`}>
                                                    {trend.type}
                                                </span>
                                            </div>
                                            <h4 className="text-white font-medium mb-1">{trend.trend}</h4>
                                            <p className="text-sm text-zinc-400">{trend.recommendation}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Section 2: Reinforcement Learning (Resume) */}
                            <div className="bg-surface border border-zinc-800 rounded-2xl p-6">
                                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                    <Trophy className="w-5 h-5 text-yellow-500" />
                                    Optimization Signals
                                </h3>
                                <div className="space-y-4">
                                    {insights.resumePerformance.map((perf, idx) => (
                                        <div key={idx} className="relative overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-950 p-4 rounded-xl border border-zinc-800">
                                            <div className="flex justify-between items-start mb-4 relative z-10">
                                                <div>
                                                    <div className="text-xs text-zinc-500 uppercase font-bold mb-1">Active Resume Version</div>
                                                    <div className="text-white font-mono text-sm">{perf.versionId.substring(0, 8)}...</div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-2xl font-bold text-white">{perf.interviewCount} / {perf.applicationCount}</div>
                                                    <div className="text-xs text-zinc-500">Conversion Rate</div>
                                                </div>
                                            </div>
                                            
                                            {/* Progress Bar */}
                                            <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden mb-3 relative z-10">
                                                <div 
                                                    className="bg-gradient-to-r from-primary to-secondary h-full rounded-full transition-all duration-1000"
                                                    style={{ width: `${(perf.interviewCount / Math.max(perf.applicationCount, 1)) * 100}%` }}
                                                />
                                            </div>

                                            <p className="text-xs text-zinc-400 relative z-10">
                                                This version is performing <span className="text-green-400 font-bold">{(perf.interviewCount / Math.max(perf.applicationCount, 1) * 100).toFixed(0)}%</span> better than baseline.
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Section 3: Skill Gap Surface Detection */}
                        <div className="bg-surface border border-zinc-800 rounded-2xl p-6">
                            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                                <AlertTriangle className="w-5 h-5 text-red-400" />
                                Skill Gap Surface Detection
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {insights.skillGaps.map((gap, idx) => (
                                    <div key={idx} className="bg-zinc-900 p-5 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all group">
                                        <div className="flex justify-between items-start mb-3">
                                            <h4 className="font-bold text-white text-lg">{gap.skill}</h4>
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                                                gap.impact === 'High' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                                gap.impact === 'Medium' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                                                'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                            }`}>
                                                {gap.impact} Impact
                                            </span>
                                        </div>
                                        <p className="text-xs text-zinc-400 mb-4">
                                            Missing in <span className="text-white font-bold">{gap.frequency}</span> recent target roles.
                                        </p>
                                        
                                        {gap.suggestedResource && (
                                            <div className="pt-3 border-t border-zinc-800/50">
                                                <div className="flex items-center gap-2 text-xs text-primary mb-1">
                                                    <BookOpen className="w-3 h-3" /> Suggested Resource
                                                </div>
                                                <a 
                                                    href={gap.suggestedResource.startsWith('http') ? gap.suggestedResource : `https://www.google.com/search?q=learn+${gap.skill}`}
                                                    target="_blank"
                                                    rel="noreferrer" 
                                                    className="text-xs text-zinc-300 hover:text-white hover:underline truncate block"
                                                >
                                                    {gap.suggestedResource}
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                            {insights.skillGaps.length === 0 && (
                                <div className="text-center text-zinc-500 py-10">Great job! No significant skill gaps detected in your recent applications.</div>
                            )}
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
};

export default InsightsEngine;
