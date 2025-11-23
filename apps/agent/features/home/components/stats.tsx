export const Stats = () => {
    return <section className="border-t border-border bg-card/20">
        <div className="container mx-auto px-6 py-16">
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                        10,000+
                    </div>
                    <p className="text-muted-foreground">Tweets Generated</p>
                </div>
                <div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                        95%
                    </div>
                    <p className="text-muted-foreground">User Satisfaction</p>
                </div>
                <div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                        2.5x
                    </div>
                    <p className="text-muted-foreground">Engagement Increase</p>
                </div>
            </div>
        </div>
    </section>
}