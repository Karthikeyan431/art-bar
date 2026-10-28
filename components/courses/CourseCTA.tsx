"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";
import type { CourseStatus } from "../../data/courses";

export function CourseCTA({ slug, status }: { slug: string; status: CourseStatus }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  if (status === "Coming Soon") return <div className="course-cta-block"><span className="course-status course-status-soon">Coming Soon</span><p>This class is being made with care. Check back soon for its opening date.</p></div>;

  async function startLearning() {
    setLoading(true);
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      router.push(`/login?next=/student/courses/${slug}`);
      return;
    }
    const { data: { user } } = await supabase.auth.getUser();
    setLoading(false);
    if (!user) {
      router.push(`/login?next=/student/courses/${slug}`);
      return;
    }
    router.push(`/student/courses/${slug}`);
  }

  return <div className="course-cta-block"><button className="button button-dark" type="button" onClick={startLearning} disabled={loading}>{loading ? "Checking account..." : "Start Learning"} <span aria-hidden="true">→</span></button>{message && <p className="course-cta-message" role="status">{message}</p>}</div>;
}
