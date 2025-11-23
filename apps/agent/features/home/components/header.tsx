import { useUserStore } from "@/hooks";
import { Button } from "@dpfront/ui/index"
import { Bot, LogOut } from "lucide-react"
import { useRouter } from 'next/navigation';

interface HeaderProps {
    handleLoginOpen: () => void;
}

export const Header: React.FC<HeaderProps> = ({ handleLoginOpen }) => {
    const router = useRouter();
    const { user, logout } = useUserStore();

    const handleLogout = async () => {
        await logout().then(() => router.push('/main'));
    };

    return <header className="border-b border-border bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                        <Bot className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                        X Agent
                    </h1>
                </div>
                {user ? (
                    <div className="flex items-center gap-3">
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <Button
                            variant="default"
                            className="bg-secondary border border-border text-foreground font-medium px-6 py-3 rounded-lg hover:bg-secondary/80 hover:border-primary/30 transition-all duration-200"
                            onClick={handleLogout}
                        >
                            <LogOut className="w-4 h-4 mr-2" />
                            Logout
                        </Button>
                    </div>
                ) : (
                    <Button
                        variant="default"
                        className="bg-secondary border border-border text-foreground font-medium px-6 py-3 rounded-lg hover:bg-secondary/80 hover:border-primary/30 transition-all duration-200"
                        onClick={handleLoginOpen}
                    >
                        Sign In
                    </Button>
                )}
            </div>
        </div>
    </header>
}