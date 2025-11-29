import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { BookOpen, User, Lock, GraduationCap, Users, Shield, AlertCircle } from "lucide-react";
import { toast } from "sonner@2.0.3";

export interface UserInfo {
  id: string;
  name: string;
  role: 'student' | 'faculty' | 'admin';
}

interface LoginPageProps {
  onLogin: (userInfo: UserInfo) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [userRole, setUserRole] = useState<'student' | 'faculty' | 'admin'>('student');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  
  // Signup form fields
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Demo credentials for different roles - supports multiple users
  const demoCredentials = {
    student: [
      { id: 'STU001', password: 'demo123', name: 'John Smith' },
      { id: 'STU002', password: 'student456', name: 'Emily Davis' },
      { id: 'STU003', password: 'learn789', name: 'Michael Brown' }
    ],
    faculty: [
      { id: 'FAC001', password: 'teach123', name: 'Dr. Sarah Johnson' },
      { id: 'FAC002', password: 'prof456', name: 'Dr. Robert Williams' },
      { id: 'FAC003', password: 'faculty789', name: 'Dr. Lisa Anderson' }
    ],
    admin: [
      { id: 'ADM001', password: 'admin123', name: 'Michael Chen' },
      { id: 'ADM002', password: 'super456', name: 'Jennifer Martinez' },
      { id: 'ADMIN', password: 'Admin@2024', name: 'System Administrator' }
    ]
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || !password || !userRole) return;
    
    setError("");
    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      // Check demo credentials - trim whitespace for better UX
      const demos = demoCredentials[userRole];
      const trimmedUserId = userId.trim();
      const trimmedPassword = password.trim();
      const matchedUser = demos.find(demo => demo.id === trimmedUserId && demo.password === trimmedPassword);
      
      if (matchedUser) {
        onLogin({
          id: trimmedUserId,
          name: matchedUser.name,
          role: userRole
        });
      } else {
        // Invalid credentials
        setError("Invalid credentials. Please check your ID and password.");
        toast.error("Login Failed", {
          description: "Invalid credentials. Please check your ID and password.",
        });
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!signupName || !signupEmail || !signupPassword || !confirmPassword || !userRole) {
      toast.error("Please fill in all fields");
      return;
    }

    if (signupPassword !== confirmPassword) {
      setError("Passwords do not match");
      toast.error("Passwords do not match");
      return;
    }

    if (signupPassword.length < 6) {
      setError("Password must be at least 6 characters");
      toast.error("Password must be at least 6 characters");
      return;
    }

    setError("");
    setIsLoading(true);
    
    // Simulate signup process
    setTimeout(() => {
      toast.success("Account Created Successfully", {
        description: "You can now sign in with your credentials.",
      });
      
      // Switch back to login view
      setIsSignup(false);
      setIsLoading(false);
      
      // Clear signup form
      setSignupName("");
      setSignupEmail("");
      setSignupPassword("");
      setConfirmPassword("");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-primary rounded-full p-3">
              <BookOpen className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">EduPortal</h1>
          <p className="text-gray-600 mt-2">Learning Management System</p>
        </div>

        {/* Login/Signup Card */}
        <Card className="shadow-lg border-0">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">
              {isSignup ? "Create Account" : "Welcome Back"}
            </CardTitle>
            <CardDescription className="text-center">
              {isSignup 
                ? "Sign up to get started with EduPortal" 
                : "Sign in to access your courses and assignments"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isSignup ? (
              // Signup Form
              <form onSubmit={handleSignup} className="space-y-4">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">{error}</span>
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="signupRole">Role</Label>
                  <Select value={userRole} onValueChange={(value: 'student' | 'faculty' | 'admin') => setUserRole(value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">
                        <div className="flex items-center space-x-2">
                          <GraduationCap className="h-4 w-4" />
                          <span>Student</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="faculty">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4" />
                          <span>Faculty</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="admin">
                        <div className="flex items-center space-x-2">
                          <Shield className="h-4 w-4" />
                          <span>Administrator</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signupName">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="signupName"
                      placeholder="Enter your full name"
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signupEmail">Email</Label>
                  <Input
                    id="signupEmail"
                    type="email"
                    placeholder="Enter your email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="signupPassword">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="signupPassword"
                      type="password"
                      placeholder="Create a password (min. 6 characters)"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Creating Account..." : "Sign Up"}
                </Button>
              </form>
            ) : (
              // Login Form
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">{error}</span>
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="userRole">Role</Label>
                  <Select value={userRole} onValueChange={(value: 'student' | 'faculty' | 'admin') => setUserRole(value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">
                        <div className="flex items-center space-x-2">
                          <GraduationCap className="h-4 w-4" />
                          <span>Student</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="faculty">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4" />
                          <span>Faculty</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="admin">
                        <div className="flex items-center space-x-2">
                          <Shield className="h-4 w-4" />
                          <span>Administrator</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="userId">{userRole === 'student' ? 'Student ID' : userRole === 'faculty' ? 'Faculty ID' : 'Admin ID'}</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="userId"
                      placeholder={`Enter your ${userRole} ID`}
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={isLoading || !userId || !password}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            )}

            <div className="mt-6 text-center space-y-2">
              <button
                type="button"
                onClick={() => {
                  setIsSignup(!isSignup);
                  setError("");
                }}
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                {isSignup ? "Already have an account? Sign in" : "Don't have an account? Sign up"}
              </button>
              <div className="text-sm text-gray-500">
                Need help? Contact your institution's IT support
              </div>
            </div>
          </CardContent>
        </Card>


      </div>
    </div>
  );
}