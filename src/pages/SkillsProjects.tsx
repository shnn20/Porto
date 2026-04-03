import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Code2, ExternalLink, Rocket, Zap } from "lucide-react";
import { Skill, Project } from "../types";

export default function SkillsProjects() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [skillsRes, projectsRes] = await Promise.all([
          fetch("/api/skills"),
          fetch("/api/projects"),
        ]);
        const skillsData = await skillsRes.json();
        const projectsData = await projectsRes.json();
        setSkills(skillsData);
        setProjects(projectsData);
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

  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
      {/* Skills Section */}
      <section className="space-y-12 py-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 text-blue-400 font-bold uppercase tracking-widest text-sm">
            <Zap size={16} />
            <span>Skills</span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight">Technical Arsenal</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Kumpulan teknologi dan kemampuan yang saya pelajari selama perjalanan digital saya.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-blue-500/30 transition-all group"
            >
              <div className="flex items-center space-x-3 mb-8">
                <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <Code2 size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-100">{category}</h3>
              </div>
              <div className="space-y-6">
                {skills
                  .filter((s) => s.category === category)
                  .map((skill) => (
                    <div key={skill.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300 font-medium">{skill.name}</span>
                        <span className="text-blue-400 font-mono">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full"
                        ></motion.div>
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="space-y-12 py-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 text-blue-400 font-bold uppercase tracking-widest text-sm">
            <Rocket size={16} />
            <span>Projects</span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight">Featured Works</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Beberapa proyek yang telah saya kerjakan untuk mengasah kemampuan digital saya.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden hover:border-blue-500/50 transition-all"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="pt-4">
                  <a
                    href={project.link}
                    className="inline-flex items-center text-blue-400 font-bold text-sm hover:text-blue-300 transition-colors"
                  >
                    View Project <ExternalLink size={16} className="ml-2" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
