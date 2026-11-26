import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";

const newsArticles = [
  {
    id: 1,
    title: "5 Daily Habits for a Healthier Heart",
    excerpt: "Small changes in your daily routine can significantly reduce the risk of heart disease. Learn how to protect your heart.",
    date: "March 15, 2025",
    author: "Dr. Chetan Chaturvedi",
    category: "Cardiology",
  },
  {
    id: 2,
    title: "Managing Diabetes: Diet & Lifestyle Tips",
    excerpt: "Living with diabetes requires careful planning. Discover practical diet tips and lifestyle changes to keep your sugar levels in check.",
    date: "March 10, 2025",
    author: "Dr. Avina",
    category: "Endocrinology",
  },
  {
    id: 3,
    title: "Why Regular Health Check-ups Matter",
    excerpt: "Preventive health check-ups can detect potential issues early. Here is why you should schedule one today.",
    date: "March 5, 2025",
    author: "Dr. Pratik Khare",
    category: "General Medicine",
  },
];

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">Health News & Articles</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Stay informed with the latest health tips and medical insights from our experts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.map((article) => (
            <div key={article.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow">
              {/* Dummy Image Placeholder */}
              <div className="h-48 bg-slate-200 flex items-center justify-center text-slate-400">
                <span>Health Image</span>
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  {article.category}
                </span>
                <h2 className="text-xl font-bold text-slate-900 mt-2 mb-3 line-clamp-2">
                  {article.title}
                </h2>
                <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" /> {article.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {article.date}
                  </span>
                </div>
                <Link href="#" className="inline-flex items-center text-primary font-semibold text-sm hover:underline">
                  Read More <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}