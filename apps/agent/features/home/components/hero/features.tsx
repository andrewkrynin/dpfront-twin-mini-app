import { Card } from '@dpfront/ui/index';
import { Bot, Users, TrendingUp, Zap } from 'lucide-react';
import React, { useState } from 'react'

const features = [
    {
        icon: Bot,
        title: 'AI-Powered Content',
        description: 'Generate tweets that match your style and voice',
    },
    {
        icon: Users,
        title: 'Account Analysis',
        description: 'Learn from top accounts in your niche',
    },
    {
        icon: TrendingUp,
        title: 'Trend Integration',
        description: 'Stay relevant with trending topics',
    },
    {
        icon: Zap,
        title: 'Auto-Scheduling',
        description: 'Maintain consistent posting schedule',
    },
];

interface FeatureProps {
    isVisible: boolean;
}


export const Features: React.FC<FeatureProps> = ({ isVisible }) => {

    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
                <Card
                    key={index}
                    className={`bg-card border border-border/50 rounded-xl p-6 text-center shadow-lg transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                    style={{ transitionDelay: `${index * 100 + 400}ms` }}
                >
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
            ))}
        </div>
    )
}
