export type CourseStatus = "Available" | "Coming Soon";
export type CourseCategory = "Drawing Basics" | "Portrait Drawing" | "Advanced Portraits" | "Shading & Realism" | "Creative Art";

export type CourseLesson = {
  id?: string;
  slug?: string;
  title: string;
  description?: string;
  duration: string;
  videoUrl?: string;
  content?: string;
};
export type CourseModule = { title: string; lessons: CourseLesson[] };

export type Course = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  category: CourseCategory;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  lessonCount: number;
  instructor: string;
  instructorBio: string;
  whatYouWillLearn: string[];
  requirements: string[];
  curriculum: CourseModule[];
  status: CourseStatus;
};

export const courseCategories: CourseCategory[] = ["Drawing Basics", "Portrait Drawing", "Advanced Portraits", "Shading & Realism", "Creative Art"];

export const courses: Course[] = [
  {
    id: "course-drawing-foundations",
    slug: "drawing-foundations",
    title: "Drawing Foundations",
    shortDescription: "Build a calm, confident drawing practice from line, shape and proportion.",
    description: "A considered beginning for anyone who wants to draw with more intention. We start with the marks your hand already knows, then build a visual vocabulary for seeing shape, proportion and space.",
    thumbnail: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85",
    thumbnailAlt: "Pencils and drawing tools arranged on a warm studio desk",
    category: "Drawing Basics",
    level: "Beginner",
    duration: "4 weeks",
    lessonCount: 12,
    instructor: "Mira Sen",
    instructorBio: "Mira is an artist and educator who believes good drawing begins with patient looking. Her studio practice moves between portraiture, still life and teaching.",
    whatYouWillLearn: ["See and simplify complex subjects into clear shapes", "Use line weight to describe form and attention", "Measure proportion without losing your own hand", "Build a repeatable warm-up and observation practice"],
    requirements: ["HB, 2B and 6B pencils", "A sketchbook or smooth drawing paper", "An eraser and a quiet place to observe"],
    curriculum: [
      { title: "The language of marks", lessons: [{ title: "Lines with intention", duration: "18 min" }, { title: "Shape as a starting point", duration: "24 min" }, { title: "A daily observation practice", duration: "16 min" }] },
      { title: "Seeing proportion", lessons: [{ title: "Measuring with your pencil", duration: "22 min" }, { title: "Negative space", duration: "20 min" }, { title: "A complete study", duration: "28 min" }] }
    ],
    status: "Available"
  },
  {
    id: "course-portrait-drawing",
    slug: "portrait-drawing",
    title: "Portrait Drawing",
    shortDescription: "Find the person inside the proportions and draw a face that feels present.",
    description: "A portrait course for learning to look beyond the formula. You will work from reference photographs to understand the structure of a face, the character of expression and the quiet decisions that make a drawing feel like someone.",
    thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85",
    thumbnailAlt: "Portrait subject in soft light for a drawing study",
    category: "Portrait Drawing",
    level: "Intermediate",
    duration: "6 weeks",
    lessonCount: 18,
    instructor: "Mira Sen",
    instructorBio: "Mira has spent the last decade drawing people from life and photographs. She teaches portraiture as a practice of attention, not a hunt for perfect features.",
    whatYouWillLearn: ["Map the planes and proportions of a face", "Use landmarks to keep a likeness grounded", "Draw eyes, noses and mouths as connected forms", "Develop expression through light and edge"],
    requirements: ["Basic drawing experience", "Graphite pencils from HB to 8B", "A portrait reference photograph with clear light"],
    curriculum: [
      { title: "Understanding the head", lessons: [{ title: "The head as a volume", duration: "25 min" }, { title: "Proportions that flex", duration: "27 min" }, { title: "Finding the centre line", duration: "19 min" }] },
      { title: "Features and expression", lessons: [{ title: "Eyes that belong to a face", duration: "31 min" }, { title: "Nose, mouth and character", duration: "29 min" }, { title: "A full graphite portrait", duration: "42 min" }] }
    ],
    status: "Available"
  },
  {
    id: "course-light-shadow",
    slug: "light-and-shadow",
    title: "Light & Shadow",
    shortDescription: "Create depth, atmosphere and a sense of light with confident tonal drawing.",
    description: "Learn to organise the lights and darks that make a drawing breathe. This studio-led series looks closely at value, edges and the relationship between a subject and the space around it.",
    thumbnail: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1000&q=85",
    thumbnailAlt: "Graphite pencil resting on textured drawing paper",
    category: "Shading & Realism",
    level: "Intermediate",
    duration: "5 weeks",
    lessonCount: 15,
    instructor: "Arjun Rao",
    instructorBio: "Arjun is known for spare, atmospheric graphite studies. His teaching focuses on simplifying tonal decisions so realism never becomes mechanical.",
    whatYouWillLearn: ["Build a value scale you can actually use", "Separate form shadow from cast shadow", "Control soft and hard edges", "Create depth without overworking the paper"],
    requirements: ["Graphite pencils and a blending stump", "White and toned drawing paper", "A desk lamp or single directional light"],
    curriculum: [
      { title: "The architecture of value", lessons: [{ title: "Making a value scale", duration: "17 min" }, { title: "Light direction", duration: "23 min" }, { title: "The five-value study", duration: "26 min" }] },
      { title: "Edges and atmosphere", lessons: [{ title: "Hard, soft and lost edges", duration: "24 min" }, { title: "Cast shadows", duration: "21 min" }, { title: "A tonal still life", duration: "35 min" }] }
    ],
    status: "Available"
  },
  {
    id: "course-advanced-portraiture",
    slug: "advanced-portraiture",
    title: "Advanced Portraiture",
    shortDescription: "Push likeness, gesture and material further in a complete portrait commission study.",
    description: "For artists ready to make more deliberate choices. We work through composition, reference editing and layered mark-making to develop portraits with presence and a point of view.",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85",
    thumbnailAlt: "Portrait subject photographed in warm directional light",
    category: "Advanced Portraits",
    level: "Advanced",
    duration: "8 weeks",
    lessonCount: 20,
    instructor: "Arjun Rao",
    instructorBio: "Arjun works across graphite, charcoal and ink. His studio practice is rooted in editing: knowing what to hold, what to soften and what to leave open.",
    whatYouWillLearn: ["Edit a reference photograph for a stronger composition", "Balance likeness with gesture and atmosphere", "Layer graphite and charcoal without flattening the image", "Develop a finished portrait from thumbnail to final"],
    requirements: ["Confident portrait drawing experience", "Graphite, charcoal and archival paper", "A small collection of personal reference photographs"],
    curriculum: [
      { title: "From reference to composition", lessons: [{ title: "Choosing the right image", duration: "26 min" }, { title: "Thumbnail decisions", duration: "30 min" }, { title: "Building the drawing", duration: "34 min" }] },
      { title: "Finishing with intention", lessons: [{ title: "Layering material", duration: "32 min" }, { title: "Editing the final marks", duration: "27 min" }, { title: "Presenting the finished work", duration: "18 min" }] }
    ],
    status: "Coming Soon"
  },
  {
    id: "course-colour-storytelling",
    slug: "colour-storytelling",
    title: "Colour Storytelling",
    shortDescription: "Use colour, rhythm and memory to make drawings that feel unmistakably yours.",
    description: "A playful studio series about finding a personal colour language. Through small studies and layered experiments, you will learn to use colour as mood, structure and memory rather than decoration.",
    thumbnail: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=1000&q=85",
    thumbnailAlt: "Colour studies pinned together in an artist studio",
    category: "Creative Art",
    level: "Beginner",
    duration: "4 weeks",
    lessonCount: 10,
    instructor: "Leela Thomas",
    instructorBio: "Leela is an illustrator and colour researcher who collects palettes from ordinary places: old walls, fruit stalls and evening light.",
    whatYouWillLearn: ["Build palettes from observation and memory", "Layer colour pencil with a light touch", "Use contrast to guide the eye", "Make a finished study from a personal story"],
    requirements: ["A small colour pencil set", "Mixed-media paper", "One object, photograph or memory to explore"],
    curriculum: [
      { title: "Finding a colour language", lessons: [{ title: "Collecting palettes", duration: "19 min" }, { title: "Warm and cool relationships", duration: "23 min" }, { title: "Colour through layering", duration: "25 min" }] },
      { title: "A personal study", lessons: [{ title: "From memory to image", duration: "28 min" }, { title: "Finishing and reflection", duration: "22 min" }] }
    ],
    status: "Coming Soon"
  }
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function getCourseLessons(course: Course) {
  return course.curriculum.flatMap((module, moduleIndex) => module.lessons.map((lesson, lessonIndex) => ({
    ...lesson,
    id: lesson.id ?? `${course.id}-module-${moduleIndex + 1}-lesson-${lessonIndex + 1}`,
    slug: lesson.slug ?? slugify(lesson.title),
    description: lesson.description ?? `A focused ${lesson.title.toLowerCase()} study from ${module.title.toLowerCase()}.`,
    content: lesson.content ?? `In this lesson, we slow down and practise ${lesson.title.toLowerCase()}. Keep your marks light, observe before correcting, and give the page room to breathe.`,
    moduleTitle: module.title,
    moduleIndex,
    lessonIndex
  })));
}

export function getCourseLesson(course: Course, lessonSlug: string) {
  return getCourseLessons(course).find((lesson) => lesson.slug === lessonSlug);
}
