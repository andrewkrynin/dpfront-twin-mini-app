import { Button, Card } from '@dpfront/ui/index'
import { Twitter, ArrowRight, Bot, TrendingUp, Users, Zap } from 'lucide-react'
import React, { useState, useEffect } from 'react';
import { Features } from './features';
import { useAuth } from '@dpfront/core/hooks';

export const Hero = () => {
    const { xInit, isXInit } = useAuth();
    const [isVisible, setIsVisible] = useState(false);

    const handleXLogin = () => {
        xInit('/twitter-callback');
    };

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        < section className="container mx-auto px-6 py-20" >
            <div className="text-center max-w-4xl mx-auto">
                <div className={`transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
                    <h1 className="text-6xl font-bold mb-6">
                        Your AI-Powered
                        <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent block">
                            Twitter Assistant
                        </span>
                    </h1>
                    <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                        Generate engaging, personalized content that matches your voice. Save time while
                        growing your Twitter presence with intelligent automation.
                    </p>
                </div>

                {/* Connection Card */}
                <div className={`bg-card border border-border/50 rounded-xl p-8 max-w-md mx-auto mb-16 shadow-lg transition-all duration-300 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                    <div className="mb-6">
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                            <Twitter className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Connect Your Twitter</h3>
                        <p className="text-muted-foreground text-sm">
                            Start by connecting your Twitter account to begin the magic
                        </p>
                    </div>

                    {isXInit ? (
                        <div className="text-center">
                            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                            <p className="text-sm text-muted-foreground">Connecting to Twitter...</p>
                        </div>
                    ) : (
                        <Button
                            onClick={handleXLogin}
                            className="bg-gradient-to-r from-purple-600 to-purple-500 text-white font-medium px-6 py-3 rounded-lg hover:from-purple-500 hover:to-purple-400 transition-all duration-200 w-full group shadow-lg"
                        >
                            <Twitter className="w-5 h-5 mr-2" />
                            Connect Twitter Account
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    )}
                </div>

                <Features isVisible={isVisible} />
            </div>
        </section >
    )
}
