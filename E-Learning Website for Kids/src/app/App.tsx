import React, { useState } from 'react';
import { Book, Video, Star, Award, LogOut, Menu, X, Play, CheckCircle, Lock } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './components/ui/card';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Progress } from './components/ui/progress';
import { Badge } from './components/ui/badge';

// Types
interface Chapter {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  image: string;
  lessons: Lesson[];
  locked: boolean;
}

interface Lesson {
  id: number;
  title: string;
  duration: string;
  videoUrl: string;
  completed: boolean;
}

interface UserProgress {
  chaptersCompleted: number;
  totalStars: number;
  currentStreak: number;
}

// Mock data for chapters
const chaptersData: Chapter[] = [
  {
    id: 1,
    title: "ABC's & Reading",
    description: "Learn your letters and start reading fun words!",
    icon: "📚",
    color: "bg-gradient-to-br from-pink-400 to-purple-500",
    image: "https://images.unsplash.com/photo-1721073468134-df54b77e01b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHBoYWJldCUyMGxldHRlcnMlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3Njc4MTEwNTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    locked: false,
    lessons: [
      { id: 1, title: "The Alphabet Song", duration: "5:00", videoUrl: "https://www.youtube.com/embed/BELlZKpi1Zs", completed: false },
      { id: 2, title: "Vowels A, E, I, O, U", duration: "6:30", videoUrl: "https://www.youtube.com/embed/MWdG413nNkI", completed: false },
      { id: 3, title: "Letter Sounds", duration: "8:00", videoUrl: "https://www.youtube.com/embed/BELlZKpi1Zs", completed: false },
      { id: 4, title: "Simple Words", duration: "7:15", videoUrl: "https://www.youtube.com/embed/BELlZKpi1Zs", completed: false },
    ]
  },
  {
    id: 2,
    title: "Numbers & Math",
    description: "Count, add, and subtract with fun games!",
    icon: "🔢",
    color: "bg-gradient-to-br from-blue-400 to-cyan-500",
    image: "https://images.unsplash.com/photo-1654917475197-e5b701b1dee8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGNvdW50aW5nJTIwbnVtYmVyc3xlbnwxfHx8fDE3Njc4MTEwNTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    locked: false,
    lessons: [
      { id: 1, title: "Counting 1-10", duration: "5:30", videoUrl: "https://www.youtube.com/embed/D0Ajq682yrA", completed: false },
      { id: 2, title: "Counting 1-20", duration: "6:00", videoUrl: "https://www.youtube.com/embed/D0Ajq682yrA", completed: false },
      { id: 3, title: "Simple Addition", duration: "7:00", videoUrl: "https://www.youtube.com/embed/D0Ajq682yrA", completed: false },
      { id: 4, title: "Simple Subtraction", duration: "7:00", videoUrl: "https://www.youtube.com/embed/D0Ajq682yrA", completed: false },
    ]
  },
  {
    id: 3,
    title: "Science & Nature",
    description: "Explore animals, plants, and our amazing world!",
    icon: "🌍",
    color: "bg-gradient-to-br from-green-400 to-emerald-500",
    image: "https://images.unsplash.com/photo-1622254936966-4a3c4def576f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwc2NpZW5jZSUyMG5hdHVyZXxlbnwxfHx8fDE3Njc4MTEwNTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    locked: false,
    lessons: [
      { id: 1, title: "Animals Around Us", duration: "6:00", videoUrl: "https://www.youtube.com/embed/qxKteIbUEYo", completed: false },
      { id: 2, title: "Plants and Trees", duration: "5:45", videoUrl: "https://www.youtube.com/embed/qxKteIbUEYo", completed: false },
      { id: 3, title: "Weather and Seasons", duration: "6:30", videoUrl: "https://www.youtube.com/embed/qxKteIbUEYo", completed: false },
      { id: 4, title: "Our Solar System", duration: "8:00", videoUrl: "https://www.youtube.com/embed/qxKteIbUEYo", completed: false },
    ]
  },
  {
    id: 4,
    title: "Art & Creativity",
    description: "Draw, paint, and create amazing things!",
    icon: "🎨",
    color: "bg-gradient-to-br from-yellow-400 to-orange-500",
    image: "https://images.unsplash.com/photo-1666710988451-ba4450498967?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGFydCUyMHBhaW50aW5nfGVufDF8fHx8MTc2Nzc5MTYxMHww&ixlib=rb-4.1.0&q=80&w=1080",
    locked: false,
    lessons: [
      { id: 1, title: "Colors and Shapes", duration: "5:00", videoUrl: "https://www.youtube.com/embed/pUOG8YBsZv8", completed: false },
      { id: 2, title: "Drawing Animals", duration: "7:30", videoUrl: "https://www.youtube.com/embed/pUOG8YBsZv8", completed: false },
      { id: 3, title: "Painting Fun", duration: "6:00", videoUrl: "https://www.youtube.com/embed/pUOG8YBsZv8", completed: false },
      { id: 4, title: "Crafts and Projects", duration: "8:00", videoUrl: "https://www.youtube.com/embed/pUOG8YBsZv8", completed: false },
    ]
  },
  {
    id: 5,
    title: "Friends & Feelings",
    description: "Learn about emotions and being a good friend!",
    icon: "❤️",
    color: "bg-gradient-to-br from-red-400 to-pink-500",
    image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwcGxheWluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc2Nzc3NzczM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    locked: false,
    lessons: [
      { id: 1, title: "Understanding Feelings", duration: "5:30", videoUrl: "https://www.youtube.com/embed/IGK2KprU-To", completed: false },
      { id: 2, title: "Being Kind", duration: "6:00", videoUrl: "https://www.youtube.com/embed/IGK2KprU-To", completed: false },
      { id: 3, title: "Making Friends", duration: "5:45", videoUrl: "https://www.youtube.com/embed/IGK2KprU-To", completed: false },
      { id: 4, title: "Sharing and Caring", duration: "6:30", videoUrl: "https://www.youtube.com/embed/IGK2KprU-To", completed: false },
    ]
  }
];

// Login Page Component
const LoginPage: React.FC<{ onLogin: (username: string) => void }> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onLogin(username);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl animate-bounce">🌟</div>
        <div className="absolute top-40 right-20 text-6xl animate-bounce delay-100">🎈</div>
        <div className="absolute bottom-20 left-1/4 text-6xl animate-bounce delay-200">🚀</div>
        <div className="absolute bottom-40 right-1/3 text-6xl animate-bounce delay-300">🎨</div>
      </div>
      
      <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm shadow-2xl border-4 border-white relative z-10">
        <CardHeader className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-4">
              <Book className="w-12 h-12 text-white" />
            </div>
          </div>
          <CardTitle className="text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Elixa
          </CardTitle>
          <CardDescription className="text-xl">
            Welcome to your learning adventure! 🎉
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-lg">What's your name?</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-12 text-lg border-2 border-purple-200 focus:border-purple-500"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-lg">Secret Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 text-lg border-2 border-purple-200 focus:border-purple-500"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full h-14 text-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              Start Learning! 🚀
            </Button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-4">
            New here? Just enter your name to get started!
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

// Dashboard Component
const Dashboard: React.FC<{
  username: string;
  onSelectChapter: (chapter: Chapter) => void;
  progress: UserProgress;
  onLogout: () => void;
}> = ({ username, onSelectChapter, progress, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white border-b-4 border-purple-200 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-2">
                <Book className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Elixa
              </h1>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="font-bold">{progress.totalStars} Stars</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                  {username.charAt(0).toUpperCase()}
                </div>
                <span className="font-bold">Hi, {username}!</span>
              </div>
              <Button onClick={onLogout} variant="outline" size="sm">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="mt-4 pb-4 border-t-2 border-purple-100 pt-4 md:hidden">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                    {username.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-bold">Hi, {username}!</span>
                </div>
                <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full w-fit">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="font-bold">{progress.totalStars} Stars</span>
                </div>
                <Button onClick={onLogout} variant="outline" size="sm" className="w-fit">
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-gray-800 mb-4">
            Ready to Learn Today? 🎉
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            Pick a chapter and start your adventure!
          </p>
        </div>

        {/* Progress Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Chapters Completed</p>
                  <p className="text-4xl font-black">{progress.chaptersCompleted}/5</p>
                </div>
                <Award className="w-12 h-12 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-400 to-yellow-500 text-white border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Total Stars</p>
                  <p className="text-4xl font-black">{progress.totalStars}</p>
                </div>
                <Star className="w-12 h-12 opacity-80 fill-white" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-500 to-pink-600 text-white border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Day Streak</p>
                  <p className="text-4xl font-black">{progress.currentStreak} 🔥</p>
                </div>
                <div className="text-4xl">🎯</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chapters Grid */}
        <div>
          <h3 className="text-2xl md:text-3xl font-black text-gray-800 mb-6">
            Learning Chapters
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chaptersData.map((chapter) => (
              <Card 
                key={chapter.id}
                className="overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer border-4 border-white"
                onClick={() => !chapter.locked && onSelectChapter(chapter)}
              >
                <div className={`h-48 ${chapter.color} relative overflow-hidden`}>
                  <img 
                    src={chapter.image} 
                    alt={chapter.title}
                    className="w-full h-full object-cover mix-blend-overlay"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-8xl drop-shadow-lg">{chapter.icon}</span>
                  </div>
                  {chapter.locked && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Lock className="w-12 h-12 text-white" />
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-xl font-black text-gray-800">{chapter.title}</h4>
                    <Badge variant="secondary">{chapter.lessons.length} videos</Badge>
                  </div>
                  <p className="text-gray-600 mb-4">{chapter.description}</p>
                  <Progress value={0} className="h-2 mb-2" />
                  <p className="text-sm text-gray-500">0% Complete</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

// Video Learning Section Component
const VideoLearningSection: React.FC<{
  chapter: Chapter;
  onBack: () => void;
  onLessonComplete: (chapterId: number, lessonId: number) => void;
}> = ({ chapter, onBack, onLessonComplete }) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(chapter.lessons[0]);
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());

  const handleLessonComplete = () => {
    setCompletedLessons(prev => new Set([...prev, selectedLesson.id]));
    onLessonComplete(chapter.id, selectedLesson.id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white border-b-4 border-purple-200 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button onClick={onBack} variant="outline" size="sm">
              ← Back
            </Button>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{chapter.icon}</span>
              <div>
                <h1 className="text-2xl md:text-3xl font-black text-gray-800">
                  {chapter.title}
                </h1>
                <p className="text-sm text-gray-600">{chapter.description}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden border-4 border-white shadow-2xl">
              <CardContent className="p-0">
                <div className="aspect-video bg-gray-900">
                  <iframe
                    width="100%"
                    height="100%"
                    src={selectedLesson.videoUrl}
                    title={selectedLesson.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-black text-gray-800 mb-2">
                        {selectedLesson.title}
                      </h3>
                      <div className="flex items-center gap-4 text-gray-600">
                        <span className="flex items-center gap-1">
                          <Video className="w-4 h-4" />
                          {selectedLesson.duration}
                        </span>
                        {completedLessons.has(selectedLesson.id) && (
                          <Badge className="bg-green-500">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Completed
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <Button 
                    onClick={handleLessonComplete}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                    disabled={completedLessons.has(selectedLesson.id)}
                  >
                    {completedLessons.has(selectedLesson.id) ? (
                      <>
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Completed! +10 Stars ⭐
                      </>
                    ) : (
                      <>
                        Mark as Complete
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Lessons List */}
          <div>
            <Card className="border-4 border-white shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="w-6 h-6" />
                  All Lessons
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {chapter.lessons.map((lesson, index) => (
                  <div
                    key={lesson.id}
                    onClick={() => setSelectedLesson(lesson)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedLesson.id === lesson.id
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        completedLessons.has(lesson.id)
                          ? 'bg-green-500 text-white'
                          : 'bg-purple-200 text-purple-700'
                      }`}>
                        {completedLessons.has(lesson.id) ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          <span className="font-bold">{index + 1}</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-gray-800 mb-1 truncate">
                          {lesson.title}
                        </h4>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Play className="w-3 h-3" />
                          <span>{lesson.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Progress Card */}
            <Card className="mt-4 border-4 border-white shadow-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white">
              <CardContent className="p-6">
                <h4 className="font-black text-xl mb-3">Your Progress</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Lessons Completed</span>
                      <span className="font-bold">
                        {completedLessons.size}/{chapter.lessons.length}
                      </span>
                    </div>
                    <Progress 
                      value={(completedLessons.size / chapter.lessons.length) * 100} 
                      className="h-3 bg-white/30"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/30">
                    <span>Stars Earned</span>
                    <span className="text-2xl font-black">{completedLessons.size * 10} ⭐</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

// Main App Component
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [progress, setProgress] = useState<UserProgress>({
    chaptersCompleted: 0,
    totalStars: 0,
    currentStreak: 3,
  });

  const handleLogin = (name: string) => {
    setUsername(name);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setSelectedChapter(null);
  };

  const handleSelectChapter = (chapter: Chapter) => {
    setSelectedChapter(chapter);
  };

  const handleLessonComplete = (chapterId: number, lessonId: number) => {
    setProgress(prev => ({
      ...prev,
      totalStars: prev.totalStars + 10,
    }));
  };

  const handleBack = () => {
    setSelectedChapter(null);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (selectedChapter) {
    return (
      <VideoLearningSection
        chapter={selectedChapter}
        onBack={handleBack}
        onLessonComplete={handleLessonComplete}
      />
    );
  }

  return (
    <Dashboard
      username={username}
      onSelectChapter={handleSelectChapter}
      progress={progress}
      onLogout={handleLogout}
    />
  );
}
