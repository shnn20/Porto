import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Briefcase, User, Gamepad2, Compass } from "lucide-react";
import { Profile, Experience } from "../types";

export default function Home() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, experienceRes] = await Promise.all([
          fetch("/api/profile"),
          fetch("/api/experience"),
        ]);
        const profileData = await profileRes.json();
        const experienceData = await experienceRes.json();
        setProfile(profileData);
        setExperience(experienceData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center text-center space-y-8 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-blue-600 to-indigo-900 p-1 shadow-2xl shadow-blue-500/20">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
              <User size={64} className="text-blue-400" />
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-blue-500 p-3 rounded-full shadow-lg">
            <Gamepad2 size={24} className="text-white" />
          </div>
        </motion.div>

        <div className="space-y-4 max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight"
          >
            I'm <span className="text-blue-500">{profile?.name}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-slate-400 font-medium"
          >
            {profile?.role}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-slate-500 max-w-2xl mx-auto"
          >
            {profile?.description}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <a
            href="#about"
            className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-600/30 group"
          >
            Learn More
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </section>

      {/* About Me Section */}
      <section id="about" className="grid md:grid-cols-2 gap-12 items-center py-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="inline-flex items-center space-x-2 text-blue-400 font-bold uppercase tracking-widest text-sm">
            <Compass size={16} />
            <span>About Me</span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight">Exploring the Digital Frontier</h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            {profile?.bio}
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800">
              <h3 className="text-blue-400 font-bold text-2xl">100%</h3>
              <p className="text-slate-500 text-sm">Passion for Tech</p>
            </div>
            <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800">
              <h3 className="text-blue-400 font-bold text-2xl">Gaming</h3>
              <p className="text-slate-500 text-sm">Strategy Enthusiast</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative aspect-square md:aspect-video rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden"
        >
          <img
            src="https://picsum.photos/seed/shane-digital/800/600"
            alt="Digital Exploration"
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section className="space-y-12 py-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 text-blue-400 font-bold uppercase tracking-widest text-sm">
            <Briefcase size={16} />
            <span>Experience</span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight">My Journey So Far</h2>
        </div>

        <div className="grid gap-8 max-w-4xl mx-auto">
          {experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 border-l-2 border-blue-500/30 group"
            >
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50 group-hover:scale-125 transition-transform"></div>
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-colors">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                  <h3 className="text-xl font-bold text-slate-100">{exp.title}</h3>
                  <span className="text-blue-400 font-mono text-sm">{exp.period}</span>
                </div>
                <p className="text-blue-500 font-medium mb-2">{exp.company}</p>
                <p className="text-slate-400 leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
