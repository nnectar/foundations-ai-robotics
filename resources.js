// ─────────────────────────────────────────────────────────────
// Resource library for Foundations: AI & Robotics
// Each entry: title, author, url, type, track, level, technical, free, desc, tags
// type: course | book | video | paper | essay | tool | podcast | newsletter | community | report
// track: ai | robotics | both
// level: beginner | intermediate | advanced | all
// ─────────────────────────────────────────────────────────────

const RESOURCES = [
  // ───────────── MATH & FOUNDATIONS ─────────────
  {
    title: "Essence of Linear Algebra",
    author: "3Blue1Brown (Grant Sanderson)",
    url: "https://www.3blue1brown.com/topics/linear-algebra",
    type: "video", track: "both", level: "beginner", technical: true, free: true,
    desc: "The best visual intuition for vectors, matrices, and transformations ever put on the internet. Watch this before any ML course.",
    tags: ["math", "linear algebra"]
  },
  {
    title: "Essence of Calculus",
    author: "3Blue1Brown (Grant Sanderson)",
    url: "https://www.3blue1brown.com/topics/calculus",
    type: "video", track: "both", level: "beginner", technical: true, free: true,
    desc: "Visual, intuition-first calculus. Derivatives and gradients are the engine of all model training — this makes them click.",
    tags: ["math", "calculus"]
  },
  {
    title: "Mathematics for Machine Learning",
    author: "Deisenroth, Faisal & Ong",
    url: "https://mml-book.github.io/",
    type: "book", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Free textbook covering exactly the linear algebra, calculus, probability, and optimization that ML actually uses. The canonical bridge from math to ML.",
    tags: ["math", "linear algebra", "probability", "optimization"]
  },
  {
    title: "MIT 18.06: Linear Algebra",
    author: "Gilbert Strang (MIT OpenCourseWare)",
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    type: "course", track: "both", level: "intermediate", technical: true, free: true,
    desc: "The legendary full linear algebra course. Deeper than you strictly need to start, but the gold standard if you want real fluency.",
    tags: ["math", "linear algebra"]
  },
  {
    title: "Khan Academy: Statistics & Probability",
    author: "Khan Academy",
    url: "https://www.khanacademy.org/math/statistics-probability",
    type: "course", track: "both", level: "beginner", technical: true, free: true,
    desc: "Gentle, exercise-driven grounding in probability and statistics — the language of uncertainty that both ML and robot state estimation are built on.",
    tags: ["math", "probability", "statistics"]
  },
  {
    title: "StatQuest",
    author: "Josh Starmer",
    url: "https://www.youtube.com/@statquest",
    type: "video", track: "ai", level: "beginner", technical: true, free: true,
    desc: "Every core statistics and ML concept explained one small step at a time, with disarming clarity. Ideal when a textbook explanation isn't landing.",
    tags: ["statistics", "machine learning"]
  },
  {
    title: "Python for Everybody",
    author: "Dr. Charles Severance (University of Michigan)",
    url: "https://www.py4e.com/",
    type: "course", track: "both", level: "beginner", technical: true, free: true,
    desc: "The friendliest zero-to-competent Python course. Python is the lingua franca of both AI and robotics — start here if you're new to code.",
    tags: ["programming", "python"]
  },

  // ───────────── MACHINE LEARNING ─────────────
  {
    title: "Machine Learning Specialization",
    author: "Andrew Ng (DeepLearning.AI / Coursera)",
    url: "https://www.coursera.org/specializations/machine-learning-introduction",
    type: "course", track: "ai", level: "beginner", technical: true, free: false,
    desc: "The modern successor to the most-taken ML course in history. Regression, classification, neural nets, decision trees — the canonical on-ramp. Auditable for free.",
    tags: ["machine learning", "fundamentals"]
  },
  {
    title: "An Introduction to Statistical Learning (ISLR/ISLP)",
    author: "James, Witten, Hastie & Tibshirani",
    url: "https://www.statlearning.com/",
    type: "book", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Free, rigorous-but-readable textbook on classical ML: regression, trees, SVMs, resampling. Now with a Python edition. The classical foundation LLM-era ML still rests on.",
    tags: ["machine learning", "statistics"]
  },
  {
    title: "Stanford CS229: Machine Learning",
    author: "Stanford University",
    url: "https://cs229.stanford.edu/",
    type: "course", track: "ai", level: "advanced", technical: true, free: true,
    desc: "The famous graduate ML course — full lecture notes and videos free. The mathematical treatment of what Ng's Coursera course introduces gently.",
    tags: ["machine learning", "theory"]
  },
  {
    title: "Google Machine Learning Crash Course",
    author: "Google",
    url: "https://developers.google.com/machine-learning/crash-course",
    type: "course", track: "ai", level: "beginner", technical: true, free: true,
    desc: "Fast, practical, exercise-heavy introduction with real TensorFlow code. A good complement to Ng if you prefer doing over lectures.",
    tags: ["machine learning", "fundamentals"]
  },
  {
    title: "Kaggle Learn",
    author: "Kaggle",
    url: "https://www.kaggle.com/learn",
    type: "course", track: "ai", level: "beginner", technical: true, free: true,
    desc: "Bite-size hands-on tutorials (pandas, ML, feature engineering) that run in your browser, plus competitions to practice on real data.",
    tags: ["machine learning", "practice", "data science"]
  },
  {
    title: "Artificial Intelligence: A Modern Approach",
    author: "Stuart Russell & Peter Norvig",
    url: "https://aima.cs.berkeley.edu/",
    type: "book", track: "ai", level: "intermediate", technical: true, free: false,
    desc: "The standard university AI textbook for three decades — search, logic, planning, probabilistic reasoning, learning. The map of AI beyond just neural networks.",
    tags: ["ai fundamentals", "textbook"]
  },

  // ───────────── DEEP LEARNING ─────────────
  {
    title: "Neural Networks: Zero to Hero",
    author: "Andrej Karpathy",
    url: "https://karpathy.ai/zero-to-hero.html",
    type: "course", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Build backpropagation, then a language model, then GPT — from scratch, in code, with one of the field's best teachers. Arguably the highest-signal free DL material anywhere.",
    tags: ["deep learning", "from scratch", "llms"]
  },
  {
    title: "Practical Deep Learning for Coders",
    author: "fast.ai (Jeremy Howard)",
    url: "https://course.fast.ai/",
    type: "course", track: "ai", level: "beginner", technical: true, free: true,
    desc: "Top-down teaching: train state-of-the-art models in lesson one, then peel back the layers. The fastest route from 'can code' to 'can train models'.",
    tags: ["deep learning", "practical"]
  },
  {
    title: "Neural Networks / Deep Learning series",
    author: "3Blue1Brown",
    url: "https://www.3blue1brown.com/topics/neural-networks",
    type: "video", track: "ai", level: "beginner", technical: true, free: true,
    desc: "Visual walkthrough of what a neural network actually is, how gradient descent trains it, and — in the newer chapters — how transformers and attention work.",
    tags: ["deep learning", "transformers", "intuition"]
  },
  {
    title: "Deep Learning Specialization",
    author: "Andrew Ng (DeepLearning.AI)",
    url: "https://www.coursera.org/specializations/deep-learning",
    type: "course", track: "ai", level: "intermediate", technical: true, free: false,
    desc: "Five-course sequence on neural nets, regularization, CNNs, and sequence models. More structured and gentle than Karpathy; pairs well with fast.ai.",
    tags: ["deep learning"]
  },
  {
    title: "Dive into Deep Learning (d2l.ai)",
    author: "Zhang, Lipton, Li & Smola",
    url: "https://d2l.ai/",
    type: "book", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Free interactive textbook where every concept comes with runnable PyTorch/JAX code. Used at 500+ universities.",
    tags: ["deep learning", "pytorch"]
  },
  {
    title: "Understanding Deep Learning",
    author: "Simon J.D. Prince",
    url: "https://udlbook.github.io/udlbook/",
    type: "book", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Free, beautifully illustrated 2023+ textbook covering everything from MLPs to transformers and diffusion models. The best modern DL theory book.",
    tags: ["deep learning", "theory"]
  },
  {
    title: "Deep Learning",
    author: "Goodfellow, Bengio & Courville",
    url: "https://www.deeplearningbook.org/",
    type: "book", track: "ai", level: "advanced", technical: true, free: true,
    desc: "The classic 2016 reference text, free online. Dated on architectures but still the deepest treatment of the underlying math and theory.",
    tags: ["deep learning", "theory"]
  },
  {
    title: "Stanford CS231n: Deep Learning for Computer Vision",
    author: "Stanford University",
    url: "https://cs231n.stanford.edu/",
    type: "course", track: "both", level: "advanced", technical: true, free: true,
    desc: "The famous vision course — CNNs, detection, segmentation. Directly relevant to robot perception too. Notes and lectures free.",
    tags: ["computer vision", "deep learning"]
  },
  {
    title: "PyTorch Tutorials",
    author: "PyTorch Team",
    url: "https://pytorch.org/tutorials/",
    type: "tool", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Official tutorials for the framework nearly all modern AI research and robot learning is written in. The 60-minute blitz is the standard starting point.",
    tags: ["pytorch", "tooling"]
  },
  {
    title: "Distill.pub",
    author: "Distill (archive)",
    url: "https://distill.pub/",
    type: "essay", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Archived journal of interactive ML explanations — feature visualization, attention, momentum. Still some of the clearest technical writing in the field.",
    tags: ["deep learning", "interpretability", "visualization"]
  },

  // ───────────── LLMs & MODERN AI ─────────────
  {
    title: "Attention Is All You Need",
    author: "Vaswani et al. (2017)",
    url: "https://arxiv.org/abs/1706.03762",
    type: "paper", track: "ai", level: "advanced", technical: true, free: true,
    desc: "The paper that introduced the transformer — the architecture behind every modern LLM. Read it after the Illustrated Transformer, not before.",
    tags: ["transformers", "llms", "landmark paper"]
  },
  {
    title: "The Illustrated Transformer",
    author: "Jay Alammar",
    url: "https://jalammar.github.io/illustrated-transformer/",
    type: "essay", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "The classic visual explainer of attention and transformers. The standard first stop before reading the actual paper.",
    tags: ["transformers", "llms"]
  },
  {
    title: "Intro to Large Language Models (1hr talk)",
    author: "Andrej Karpathy",
    url: "https://www.youtube.com/watch?v=zjkBMFhNj_g",
    type: "video", track: "ai", level: "beginner", technical: true, free: true,
    desc: "The best single hour on what LLMs are, how they're trained, and where they're going — accessible without any ML background.",
    tags: ["llms", "overview"]
  },
  {
    title: "Hugging Face LLM Course",
    author: "Hugging Face",
    url: "https://huggingface.co/learn/llm-course",
    type: "course", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Free hands-on course on transformers, fine-tuning, and the Hugging Face ecosystem — the practical toolkit of applied NLP work.",
    tags: ["llms", "nlp", "fine-tuning"]
  },
  {
    title: "Stanford CS224n: NLP with Deep Learning",
    author: "Stanford University",
    url: "https://web.stanford.edu/class/cs224n/",
    type: "course", track: "ai", level: "advanced", technical: true, free: true,
    desc: "The definitive university NLP course, from word vectors through transformers and LLMs. Lectures free on YouTube.",
    tags: ["nlp", "llms", "deep learning"]
  },
  {
    title: "Anthropic Academy & Docs",
    author: "Anthropic",
    url: "https://docs.anthropic.com/",
    type: "course", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Practical guides on prompt engineering, tool use, and building with LLMs — plus interpretability and alignment research if you want to go deeper.",
    tags: ["llms", "prompt engineering", "building"]
  },
  {
    title: "Spinning Up in Deep RL",
    author: "OpenAI",
    url: "https://spinningup.openai.com/",
    type: "course", track: "both", level: "intermediate", technical: true, free: true,
    desc: "Educational resource built to take you from RL basics to implementing policy-gradient algorithms — the bridge between RL theory and working code.",
    tags: ["reinforcement learning", "deep rl"]
  },
  {
    title: "Reinforcement Learning: An Introduction",
    author: "Richard Sutton & Andrew Barto",
    url: "http://incompleteideas.net/book/the-book.html",
    type: "book", track: "both", level: "intermediate", technical: true, free: true,
    desc: "THE reinforcement learning textbook, free from the authors. RL is how robots and agents learn from interaction — this is its bible.",
    tags: ["reinforcement learning", "textbook"]
  },
  {
    title: "David Silver's RL Course",
    author: "David Silver (DeepMind / UCL)",
    url: "https://www.davidsilver.uk/teaching/",
    type: "course", track: "both", level: "intermediate", technical: true, free: true,
    desc: "Ten lectures from the lead researcher behind AlphaGo. The classic video companion to Sutton & Barto.",
    tags: ["reinforcement learning"]
  },
  {
    title: "Hugging Face Deep RL Course",
    author: "Hugging Face",
    url: "https://huggingface.co/learn/deep-rl-course",
    type: "course", track: "both", level: "intermediate", technical: true, free: true,
    desc: "Hands-on deep RL: train agents in simulated environments from lunar landers to robotic tasks, with modern libraries.",
    tags: ["reinforcement learning", "practice"]
  },
  {
    title: "Papers with Code",
    author: "Meta AI",
    url: "https://paperswithcode.com/",
    type: "tool", track: "ai", level: "advanced", technical: true, free: true,
    desc: "Research papers linked to their open-source implementations and benchmark leaderboards. How practitioners track the state of the art.",
    tags: ["research", "papers"]
  },

  // ───────────── ROBOTICS: CORE ─────────────
  {
    title: "Modern Robotics: Mechanics, Planning, and Control",
    author: "Kevin Lynch & Frank Park",
    url: "http://hades.mech.northwestern.edu/index.php/Modern_Robotics",
    type: "book", track: "robotics", level: "intermediate", technical: true, free: true,
    desc: "The modern standard robotics textbook — free PDF, ~100 companion videos, software library, and a full Coursera specialization. The spine of any serious robotics curriculum.",
    tags: ["kinematics", "dynamics", "control", "textbook"]
  },
  {
    title: "Modern Robotics Specialization",
    author: "Northwestern University (Coursera)",
    url: "https://www.coursera.org/specializations/modernrobotics",
    type: "course", track: "robotics", level: "intermediate", technical: true, free: false,
    desc: "The six-course Coursera companion to the Lynch & Park book, with graded assignments and simulation projects. Auditable for free.",
    tags: ["kinematics", "dynamics", "control"]
  },
  {
    title: "Robot Academy",
    author: "Peter Corke (QUT)",
    url: "https://robotacademy.net.au/",
    type: "course", track: "robotics", level: "beginner", technical: true, free: true,
    desc: "200+ short video lessons covering the full undergraduate robotics sequence — kinematics, dynamics, vision, control — from a master teacher. The gentlest serious introduction.",
    tags: ["fundamentals", "kinematics", "vision"]
  },
  {
    title: "Introduction to Robotics: Mechanics and Control",
    author: "John J. Craig",
    url: "https://www.pearson.com/en-us/subject-catalog/p/introduction-to-robotics-mechanics-and-control/P200000003330",
    type: "book", track: "robotics", level: "intermediate", technical: true, free: false,
    desc: "The classic manipulator-robotics textbook used in university courses for decades. More traditional notation than Lynch & Park; either works.",
    tags: ["kinematics", "manipulators", "textbook"]
  },
  {
    title: "Underactuated Robotics",
    author: "Russ Tedrake (MIT)",
    url: "https://underactuated.mit.edu/",
    type: "course", track: "robotics", level: "advanced", technical: true, free: true,
    desc: "MIT's famous course on dynamics and control for legged robots, manipulation, and other systems you can't fully command. Free interactive textbook with runnable examples.",
    tags: ["control", "dynamics", "legged robots"]
  },
  {
    title: "Robotic Manipulation",
    author: "Russ Tedrake (MIT)",
    url: "https://manipulation.mit.edu/",
    type: "course", track: "robotics", level: "advanced", technical: true, free: true,
    desc: "Free MIT course/textbook on perception, planning, and control for manipulation — the problem at the center of modern robot learning.",
    tags: ["manipulation", "perception", "planning"]
  },
  {
    title: "Probabilistic Robotics",
    author: "Thrun, Burgard & Fox",
    url: "https://mitpress.mit.edu/9780262201629/probabilistic-robotics/",
    type: "book", track: "robotics", level: "advanced", technical: true, free: false,
    desc: "The definitive book on how robots handle uncertainty — Kalman filters, particle filters, SLAM. Written by the team behind the DARPA Grand Challenge win.",
    tags: ["slam", "state estimation", "probability"]
  },
  {
    title: "Planning Algorithms",
    author: "Steven LaValle",
    url: "http://lavalle.pl/planning/",
    type: "book", track: "robotics", level: "advanced", technical: true, free: true,
    desc: "Free, comprehensive text on motion planning — configuration spaces, sampling-based planners (RRTs), and decision-theoretic planning.",
    tags: ["motion planning"]
  },
  {
    title: "SLAM Course & Lectures",
    author: "Cyrill Stachniss (University of Bonn)",
    url: "https://www.youtube.com/@CyrillStachniss",
    type: "video", track: "robotics", level: "advanced", technical: true, free: true,
    desc: "Full university courses on SLAM, mobile sensing, and photogrammetry, free on YouTube. The standard resource for learning how robots map and localize.",
    tags: ["slam", "mapping", "perception"]
  },

  // ───────────── ROBOTICS: CONTROL ─────────────
  {
    title: "Control System Lectures",
    author: "Brian Douglas",
    url: "https://www.youtube.com/@ControlLectures",
    type: "video", track: "robotics", level: "beginner", technical: true, free: true,
    desc: "The most intuitive introduction to control theory on the internet — PID, frequency response, state space — in clear, hand-drawn videos.",
    tags: ["control theory", "pid"]
  },
  {
    title: "Control Bootcamp",
    author: "Steve Brunton (University of Washington)",
    url: "https://www.youtube.com/playlist?list=PLMrJAkhIeNNR20Mz-VpzgfQs5zrYi085m",
    type: "video", track: "robotics", level: "intermediate", technical: true, free: true,
    desc: "A complete modern control course — state space, controllability, LQR, Kalman filters, robust control — in one legendary YouTube playlist.",
    tags: ["control theory", "state space", "lqr"]
  },

  // ───────────── ROBOTICS: SOFTWARE & SIMULATION ─────────────
  {
    title: "ROS 2 Documentation & Tutorials",
    author: "Open Robotics",
    url: "https://docs.ros.org/",
    type: "tool", track: "robotics", level: "intermediate", technical: true, free: true,
    desc: "The Robot Operating System — the middleware most research and industrial robots run on. The official tutorials take you from install to a working robot stack.",
    tags: ["ros", "software", "middleware"]
  },
  {
    title: "Articulated Robotics",
    author: "Josh Newans",
    url: "https://articulatedrobotics.xyz/",
    type: "video", track: "robotics", level: "beginner", technical: true, free: true,
    desc: "The best beginner-friendly ROS 2 series: build a real mobile robot from scratch — design, electronics, simulation, navigation — with every step explained.",
    tags: ["ros", "mobile robots", "build"]
  },
  {
    title: "The Construct",
    author: "The Construct",
    url: "https://www.theconstruct.ai/",
    type: "course", track: "robotics", level: "intermediate", technical: true, free: false,
    desc: "Browser-based ROS learning environment with structured courses and simulated robots — no local install needed. Free tier available.",
    tags: ["ros", "simulation", "practice"]
  },
  {
    title: "Gazebo Simulator",
    author: "Open Robotics",
    url: "https://gazebosim.org/",
    type: "tool", track: "robotics", level: "intermediate", technical: true, free: true,
    desc: "The standard open-source robot simulator, tightly integrated with ROS 2. Where you test robots before (or instead of) building them.",
    tags: ["simulation", "ros"]
  },
  {
    title: "MuJoCo",
    author: "Google DeepMind",
    url: "https://mujoco.org/",
    type: "tool", track: "both", level: "advanced", technical: true, free: true,
    desc: "Fast, accurate physics engine that has become the standard for robot learning research — now free and open source.",
    tags: ["simulation", "robot learning", "physics"]
  },
  {
    title: "NVIDIA Isaac Sim & Isaac Lab",
    author: "NVIDIA",
    url: "https://developer.nvidia.com/isaac/sim",
    type: "tool", track: "robotics", level: "advanced", technical: true, free: true,
    desc: "GPU-accelerated, photorealistic robot simulation used for large-scale RL training and sim-to-real transfer in modern robotics labs.",
    tags: ["simulation", "robot learning", "sim-to-real"]
  },
  {
    title: "OpenCV Tutorials",
    author: "OpenCV",
    url: "https://docs.opencv.org/master/d9/df8/tutorial_root.html",
    type: "tool", track: "both", level: "intermediate", technical: true, free: true,
    desc: "The standard computer vision library. Cameras are robots' most important sensor — this is the practical toolkit for using them.",
    tags: ["computer vision", "perception"]
  },
  {
    title: "Computer Vision: Algorithms and Applications",
    author: "Richard Szeliski",
    url: "https://szeliski.org/Book/",
    type: "book", track: "both", level: "advanced", technical: true, free: true,
    desc: "The comprehensive computer vision reference, free from the author. From image formation to deep-learning-era recognition and 3D reconstruction.",
    tags: ["computer vision", "textbook"]
  },

  // ───────────── ROBOTICS: HARDWARE & ROBOT LEARNING ─────────────
  {
    title: "Arduino Documentation & Tutorials",
    author: "Arduino",
    url: "https://docs.arduino.cc/",
    type: "tool", track: "robotics", level: "beginner", technical: true, free: true,
    desc: "The classic entry point to embedded electronics — read sensors, drive motors, blink LEDs. Every roboticist's first hardware is usually an Arduino.",
    tags: ["hardware", "electronics", "embedded"]
  },
  {
    title: "Paul McWhorter Arduino Tutorials",
    author: "Paul McWhorter",
    url: "https://www.youtube.com/playlist?list=PLGs0VKk2DiYw-L-RibttcvK-WBZm8WLEP",
    type: "video", track: "robotics", level: "beginner", technical: true, free: true,
    desc: "Patient, thorough 'New Arduino Tutorials' series that assumes nothing. The most recommended way to learn electronics by doing.",
    tags: ["hardware", "electronics", "arduino"]
  },
  {
    title: "Raspberry Pi Projects & Docs",
    author: "Raspberry Pi Foundation",
    url: "https://www.raspberrypi.com/documentation/",
    type: "tool", track: "robotics", level: "beginner", technical: true, free: true,
    desc: "The standard single-board Linux computer for robot brains — runs ROS, OpenCV, and Python where an Arduino can't.",
    tags: ["hardware", "embedded", "linux"]
  },
  {
    title: "LeRobot",
    author: "Hugging Face",
    url: "https://huggingface.co/lerobot",
    type: "tool", track: "robotics", level: "intermediate", technical: true, free: true,
    desc: "Open-source robot learning: affordable robot arms (SO-100/SO-101), imitation learning, and pretrained policies. The most accessible entry into training real robots with AI.",
    tags: ["robot learning", "imitation learning", "hardware", "open source"]
  },
  {
    title: "James Bruton",
    author: "James Bruton",
    url: "https://www.youtube.com/@jamesbruton",
    type: "video", track: "robotics", level: "all", technical: true, free: true,
    desc: "Former toy designer who open-sources ambitious robot builds — walking robots, balancing robots, robot dogs. Inspiration plus real build detail.",
    tags: ["builds", "hardware", "inspiration"]
  },
  {
    title: "RT-2 / Robotics Transformer papers",
    author: "Google DeepMind",
    url: "https://robotics-transformer2.github.io/",
    type: "paper", track: "robotics", level: "advanced", technical: true, free: true,
    desc: "Landmark work on vision-language-action models — LLM-style models that output robot actions. The clearest window into where AI and robotics are merging.",
    tags: ["robot learning", "vla", "landmark paper"]
  },

  // ───────────── LANDMARK PAPERS & ESSAYS ─────────────
  {
    title: "Computing Machinery and Intelligence",
    author: "Alan Turing (1950)",
    url: "https://academic.oup.com/mind/article/LIX/236/433/986238",
    type: "paper", track: "ai", level: "all", technical: false, free: true,
    desc: "The founding document of AI — where the Turing Test comes from. Still startlingly readable and prescient after 75 years.",
    tags: ["history", "landmark paper", "philosophy"]
  },
  {
    title: "The Bitter Lesson",
    author: "Rich Sutton (2019)",
    url: "http://www.incompleteideas.net/IncIdeas/BitterLesson.html",
    type: "essay", track: "both", level: "all", technical: false, free: true,
    desc: "A two-page essay arguing that general methods leveraging computation always beat human-designed cleverness. The most-cited framing of why scaling works.",
    tags: ["philosophy", "scaling", "essay"]
  },
  {
    title: "ImageNet Classification with Deep CNNs (AlexNet)",
    author: "Krizhevsky, Sutskever & Hinton (2012)",
    url: "https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks",
    type: "paper", track: "ai", level: "advanced", technical: true, free: true,
    desc: "The paper that ignited the deep learning era by crushing the ImageNet benchmark. Historically essential.",
    tags: ["landmark paper", "computer vision", "history"]
  },
  {
    title: "Language Models are Few-Shot Learners (GPT-3)",
    author: "Brown et al. (2020)",
    url: "https://arxiv.org/abs/2005.14165",
    type: "paper", track: "ai", level: "advanced", technical: true, free: true,
    desc: "The GPT-3 paper — where in-context learning and the modern LLM paradigm became undeniable.",
    tags: ["landmark paper", "llms"]
  },
  {
    title: "Machines of Loving Grace",
    author: "Dario Amodei (2024)",
    url: "https://darioamodei.com/machines-of-loving-grace",
    type: "essay", track: "ai", level: "all", technical: false, free: true,
    desc: "Anthropic's CEO on what a good outcome from powerful AI could concretely look like — health, poverty, governance. The optimistic counterweight to risk-only framing.",
    tags: ["futures", "essay", "policy"]
  },

  // ───────────── NON-TECHNICAL: BOOKS ─────────────
  {
    title: "The Alignment Problem",
    author: "Brian Christian",
    url: "https://brianchristian.org/the-alignment-problem/",
    type: "book", track: "ai", level: "all", technical: false, free: false,
    desc: "The best single book on how ML systems actually work, fail, and get aligned with human values — rigorous reporting that doubles as a painless technical education.",
    tags: ["alignment", "ethics", "narrative"]
  },
  {
    title: "Human Compatible",
    author: "Stuart Russell",
    url: "https://en.wikipedia.org/wiki/Human_Compatible",
    type: "book", track: "ai", level: "all", technical: false, free: false,
    desc: "The co-author of the standard AI textbook on why the field's classical objective — optimize a fixed goal — is dangerous, and how to rebuild AI around human preferences.",
    tags: ["alignment", "safety", "philosophy"]
  },
  {
    title: "Superintelligence",
    author: "Nick Bostrom",
    url: "https://en.wikipedia.org/wiki/Superintelligence:_Paths,_Dangers,_Strategies",
    type: "book", track: "ai", level: "all", technical: false, free: false,
    desc: "The 2014 book that put existential risk from AI on the intellectual map. Dense but foundational to the entire safety debate.",
    tags: ["safety", "philosophy", "futures"]
  },
  {
    title: "Atlas of AI",
    author: "Kate Crawford",
    url: "https://yalebooks.yale.edu/book/9780300264630/atlas-of-ai/",
    type: "book", track: "ai", level: "all", technical: false, free: false,
    desc: "AI as an extractive industry: the minerals, labor, data, and power behind the models. The essential materialist critique.",
    tags: ["ethics", "politics", "critique"]
  },
  {
    title: "Weapons of Math Destruction",
    author: "Cathy O'Neil",
    url: "https://en.wikipedia.org/wiki/Weapons_of_Math_Destruction",
    type: "book", track: "ai", level: "all", technical: false, free: false,
    desc: "How opaque algorithmic systems already shape credit, jobs, policing, and education — the book that made 'algorithmic bias' a mainstream concern.",
    tags: ["ethics", "fairness", "society"]
  },
  {
    title: "The Coming Wave",
    author: "Mustafa Suleyman",
    url: "https://the-coming-wave.com/",
    type: "book", track: "both", level: "all", technical: false, free: false,
    desc: "A DeepMind co-founder on the containment problem: what happens when AI and synthetic biology proliferate faster than institutions can adapt.",
    tags: ["policy", "futures", "governance"]
  },
  {
    title: "Genius Makers",
    author: "Cade Metz",
    url: "https://www.penguinrandomhouse.com/books/564698/genius-makers-by-cade-metz/",
    type: "book", track: "ai", level: "all", technical: false, free: false,
    desc: "The narrative history of deep learning — Hinton, the labs, the rivalries, the auction of a three-person startup that changed everything.",
    tags: ["history", "narrative"]
  },
  {
    title: "The Worlds I See",
    author: "Fei-Fei Li",
    url: "https://www.macmillanpublishers.com/books/9781250897930/theworldsisee",
    type: "book", track: "ai", level: "all", technical: false, free: false,
    desc: "Memoir from the creator of ImageNet — immigration, science, and the human story behind the dataset that made deep learning possible.",
    tags: ["history", "memoir", "computer vision"]
  },
  {
    title: "Chip War",
    author: "Chris Miller",
    url: "https://www.simonandschuster.com/books/Chip-War/Chris-Miller/9781982172008",
    type: "book", track: "both", level: "all", technical: false, free: false,
    desc: "The geopolitics of semiconductors — the material substrate of AI. Explains why compute is the strategic resource of the century.",
    tags: ["geopolitics", "hardware", "history"]
  },
  {
    title: "Co-Intelligence",
    author: "Ethan Mollick",
    url: "https://www.penguinrandomhouse.com/books/741805/co-intelligence-by-ethan-mollick/",
    type: "book", track: "ai", level: "beginner", technical: false, free: false,
    desc: "The most practical non-technical book on actually working with LLMs day to day — from the Wharton professor whose experiments defined the genre.",
    tags: ["practice", "work", "llms"]
  },
  {
    title: "The New Breed",
    author: "Kate Darling",
    url: "https://www.harpercollins.com/products/the-new-breed-kate-darling",
    type: "book", track: "robotics", level: "all", technical: false, free: false,
    desc: "MIT Media Lab researcher argues we should think about robots the way we think about animals — partners with different capabilities, not human replacements. The best non-technical robotics book.",
    tags: ["ethics", "human-robot interaction", "society"]
  },
  {
    title: "Rise of the Robots",
    author: "Martin Ford",
    url: "https://en.wikipedia.org/wiki/Rise_of_the_Robots_(book)",
    type: "book", track: "robotics", level: "all", technical: false, free: false,
    desc: "The influential case that automation is coming for cognitive work too, and what that means for jobs and the economy.",
    tags: ["economics", "automation", "society"]
  },
  {
    title: "Life 3.0",
    author: "Max Tegmark",
    url: "https://en.wikipedia.org/wiki/Life_3.0",
    type: "book", track: "ai", level: "all", technical: false, free: false,
    desc: "A physicist's tour of possible AI futures, from utopias to failure modes — a broad, scenario-driven introduction to the big questions.",
    tags: ["futures", "philosophy"]
  },

  // ───────────── STAYING CURRENT ─────────────
  {
    title: "Import AI",
    author: "Jack Clark (Anthropic co-founder)",
    url: "https://importai.substack.com/",
    type: "newsletter", track: "ai", level: "all", technical: false, free: true,
    desc: "Weekly analysis of AI research and policy, read by the people who make both. Ends each issue with speculative fiction.",
    tags: ["news", "policy", "research"]
  },
  {
    title: "The Batch",
    author: "DeepLearning.AI (Andrew Ng)",
    url: "https://www.deeplearning.ai/the-batch/",
    type: "newsletter", track: "ai", level: "beginner", technical: false, free: true,
    desc: "Accessible weekly AI news with Andrew Ng's letter on top. The gentlest way to stay current.",
    tags: ["news"]
  },
  {
    title: "Interconnects",
    author: "Nathan Lambert",
    url: "https://www.interconnects.ai/",
    type: "newsletter", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "The best technical writing on how frontier models are actually trained — RLHF, open models, post-training — from an Ai2 researcher.",
    tags: ["research", "llms", "training"]
  },
  {
    title: "Ahead of AI",
    author: "Sebastian Raschka",
    url: "https://magazine.sebastianraschka.com/",
    type: "newsletter", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Careful, code-grounded explainers of new LLM research and architecture trends from a veteran ML educator.",
    tags: ["research", "llms"]
  },
  {
    title: "State of AI Report",
    author: "Nathan Benaich",
    url: "https://www.stateof.ai/",
    type: "report", track: "both", level: "all", technical: false, free: true,
    desc: "The annual slide deck summarizing everything that happened in AI research, industry, politics, and safety. Read one and you're caught up on the year.",
    tags: ["overview", "industry", "annual"]
  },
  {
    title: "Stanford AI Index Report",
    author: "Stanford HAI",
    url: "https://aiindex.stanford.edu/",
    type: "report", track: "ai", level: "all", technical: false, free: true,
    desc: "The most rigorous annual data on AI progress, economics, policy, and public opinion. The citation source for 'how fast is this moving?'",
    tags: ["data", "policy", "annual"]
  },
  {
    title: "IEEE Spectrum Robotics",
    author: "IEEE",
    url: "https://spectrum.ieee.org/topic/robotics/",
    type: "newsletter", track: "robotics", level: "all", technical: false, free: true,
    desc: "The best ongoing journalism on robotics — hardware launches, research breakthroughs, and the beloved 'Video Friday' roundup.",
    tags: ["news", "robotics"]
  },

  // ───────────── PODCASTS ─────────────
  {
    title: "Lex Fridman Podcast",
    author: "Lex Fridman",
    url: "https://lexfridman.com/podcast/",
    type: "podcast", track: "both", level: "all", technical: false, free: true,
    desc: "Long-form conversations with nearly every major figure in AI and robotics — Karpathy, LeCun, Hassabis, Altman, Amodei, Boston Dynamics.",
    tags: ["interviews", "long-form"]
  },
  {
    title: "Dwarkesh Podcast",
    author: "Dwarkesh Patel",
    url: "https://www.dwarkesh.com/",
    type: "podcast", track: "ai", level: "intermediate", technical: false, free: true,
    desc: "The most rigorous AI interview show — deeply researched conversations about scaling, alignment, and AI progress with researchers and lab leaders.",
    tags: ["interviews", "research", "futures"]
  },
  {
    title: "The Robot Brains Podcast",
    author: "Pieter Abbeel (UC Berkeley / Covariant)",
    url: "https://www.therobotbrains.ai/",
    type: "podcast", track: "robotics", level: "all", technical: false, free: true,
    desc: "A leading robot-learning researcher interviews the people building AI-powered robots — the best window into the field's frontier.",
    tags: ["interviews", "robot learning"]
  },
  {
    title: "Hard Fork",
    author: "Kevin Roose & Casey Newton (NYT)",
    url: "https://www.nytimes.com/column/hard-fork",
    type: "podcast", track: "ai", level: "beginner", technical: false, free: true,
    desc: "Weekly, funny, accessible coverage of AI and tech news — the easiest listen for staying oriented without jargon.",
    tags: ["news", "accessible"]
  },

  // ───────────── COMMUNITIES ─────────────
  {
    title: "Hugging Face",
    author: "Hugging Face",
    url: "https://huggingface.co/",
    type: "community", track: "both", level: "all", technical: true, free: true,
    desc: "The GitHub of AI — open models, datasets, demos, and courses, plus the LeRobot community for open robotics. Make an account early.",
    tags: ["open source", "models", "community"]
  },
  {
    title: "r/MachineLearning & r/robotics",
    author: "Reddit",
    url: "https://www.reddit.com/r/MachineLearning/",
    type: "community", track: "both", level: "all", technical: true, free: true,
    desc: "The largest general discussion forums for both fields — research threads, project showcases, and career advice.",
    tags: ["forum", "discussion"]
  },
  {
    title: "ROS Discourse",
    author: "Open Robotics",
    url: "https://discourse.ros.org/",
    type: "community", track: "robotics", level: "intermediate", technical: true, free: true,
    desc: "The official ROS community forum — where the robotics software ecosystem coordinates and where your stack questions get answered.",
    tags: ["ros", "forum"]
  },
  {
    title: "EleutherAI Discord",
    author: "EleutherAI",
    url: "https://www.eleuther.ai/",
    type: "community", track: "ai", level: "advanced", technical: true, free: true,
    desc: "The open AI research collective that trained GPT-Neo/Pythia — a genuinely open place to watch and join real research.",
    tags: ["research", "open source", "discord"]
  },
  {
    title: "Kaggle",
    author: "Google",
    url: "https://www.kaggle.com/",
    type: "community", track: "ai", level: "all", technical: true, free: true,
    desc: "Competitions, datasets, and shared notebooks — the standard proving ground for practical ML skills.",
    tags: ["competitions", "practice"]
  },
  {
    title: "80,000 Hours — AI Career Guides",
    author: "80,000 Hours",
    url: "https://80000hours.org/problem-profiles/artificial-intelligence/",
    type: "essay", track: "ai", level: "all", technical: false, free: true,
    desc: "Deeply researched guides on AI risk and on careers in AI safety, policy, and technical research — useful even if you disagree with the framing.",
    tags: ["careers", "safety", "policy"]
  },

  // ───────────── AI FOR BUSINESS ─────────────
  {
    title: "AI for Everyone",
    author: "Andrew Ng (DeepLearning.AI / Coursera)",
    url: "https://www.coursera.org/learn/ai-for-everyone",
    type: "course", track: "ai", level: "beginner", technical: false, free: false,
    desc: "The canonical non-technical AI course: what AI can and can't do, how to spot use cases, and how to run an AI project. ~6 hours; auditable free.",
    tags: ["business", "strategy", "overview"]
  },
  {
    title: "Prediction Machines",
    author: "Agrawal, Gans & Goldfarb",
    url: "https://www.predictionmachines.ai/",
    type: "book", track: "ai", level: "all", technical: false, free: false,
    desc: "The economist's frame for AI: it drops the cost of prediction, so value shifts to data and human judgment. The clearest business mental model in print.",
    tags: ["business", "economics", "strategy"]
  },
  {
    title: "Power and Prediction",
    author: "Agrawal, Gans & Goldfarb",
    url: "https://www.predictionmachines.ai/power-prediction",
    type: "book", track: "ai", level: "all", technical: false, free: false,
    desc: "The sequel: why AI's big wins come from redesigning whole systems rather than dropping point solutions into old workflows.",
    tags: ["business", "economics", "systems"]
  },
  {
    title: "One Useful Thing",
    author: "Ethan Mollick",
    url: "https://www.oneusefulthing.org/",
    type: "newsletter", track: "ai", level: "all", technical: false, free: true,
    desc: "Evidence-first field notes on AI and work from the Wharton professor who tests everything — the essential practical newsletter.",
    tags: ["business", "work", "practice"]
  },
  {
    title: "McKinsey: The State of AI",
    author: "McKinsey & Company",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
    type: "report", track: "ai", level: "all", technical: false, free: true,
    desc: "The annual survey of what enterprises actually deploy, where value materializes, and what separates AI leaders from laggards.",
    tags: ["business", "industry", "annual"]
  },

  // ───────────── PROMPTING & WORKFLOWS ─────────────
  {
    title: "Anthropic Prompt Engineering Guide",
    author: "Anthropic",
    url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
    type: "tool", track: "ai", level: "beginner", technical: true, free: true,
    desc: "The definitive prompting reference: roles, examples, chain-of-thought, prefilling, structured output — with the reasoning behind each technique.",
    tags: ["prompt engineering", "llms", "practice"]
  },
  {
    title: "Prompt Engineering Guide",
    author: "DAIR.AI",
    url: "https://www.promptingguide.ai/",
    type: "tool", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Free, comprehensive, technique-by-technique prompting reference with links to the research behind each method.",
    tags: ["prompt engineering", "llms"]
  },
  {
    title: "NotebookLM",
    author: "Google",
    url: "https://notebooklm.google.com/",
    type: "tool", track: "ai", level: "beginner", technical: false, free: true,
    desc: "Source-grounded AI research over your own documents — upload sources, get cited answers, briefings, and audio overviews.",
    tags: ["research", "productivity", "tools"]
  },
  {
    title: "n8n",
    author: "n8n",
    url: "https://docs.n8n.io/",
    type: "tool", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Open-source workflow automation with first-class LLM and agent nodes. Self-hostable — the tinkerer's choice for business AI workflows.",
    tags: ["automation", "workflows", "business"]
  },
  {
    title: "Zapier",
    author: "Zapier",
    url: "https://zapier.com/",
    type: "tool", track: "ai", level: "beginner", technical: false, free: false,
    desc: "The no-code automation standard, now with AI steps and agents throughout — the workflow tool your least technical colleague can co-own.",
    tags: ["automation", "workflows", "business"]
  },
  {
    title: "Model Context Protocol (MCP)",
    author: "Anthropic / open standard",
    url: "https://modelcontextprotocol.io/",
    type: "tool", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "The open standard for connecting AI models to tools and data sources — the plumbing layer of serious AI workflows and agents.",
    tags: ["agents", "tooling", "standards"]
  },
  {
    title: "Building Effective Agents",
    author: "Anthropic",
    url: "https://www.anthropic.com/research/building-effective-agents",
    type: "essay", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "The essay that defined agent-building patterns: workflows vs. agents, when each is right, and why simple composable patterns beat frameworks.",
    tags: ["agents", "llms", "engineering"]
  },

  // ───────────── APPLIED AI ENGINEERING ─────────────
  {
    title: "AI Engineering",
    author: "Chip Huyen",
    url: "https://www.oreilly.com/library/view/ai-engineering/9781098166298/",
    type: "book", track: "ai", level: "intermediate", technical: true, free: false,
    desc: "The 2025 standard text on building applications with foundation models — evaluation, RAG, agents, fine-tuning decisions, inference optimization.",
    tags: ["engineering", "llms", "production"]
  },
  {
    title: "Your AI Product Needs Evals",
    author: "Hamel Husain",
    url: "https://hamel.dev/blog/posts/evals/",
    type: "essay", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "The essay every AI engineer cites: how to make LLM product quality measurable with test cases, LLM judges, and error analysis.",
    tags: ["evals", "engineering", "llms"]
  },
  {
    title: "promptfoo",
    author: "promptfoo",
    url: "https://www.promptfoo.dev/",
    type: "tool", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Open-source testing for prompts, RAG pipelines, and agents — evals as code, runnable on every change like a test suite.",
    tags: ["evals", "tooling", "engineering"]
  },
  {
    title: "Simon Willison's Weblog",
    author: "Simon Willison",
    url: "https://simonwillison.net/",
    type: "newsletter", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "The best running documentation of what actually works when building with LLMs — tools, techniques, and honest evaluations, near-daily.",
    tags: ["engineering", "llms", "news"]
  },

  // ───────────── ML IN PRODUCTION ─────────────
  {
    title: "Designing Machine Learning Systems",
    author: "Chip Huyen",
    url: "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/",
    type: "book", track: "ai", level: "intermediate", technical: true, free: false,
    desc: "The standard book on production ML: data engineering, feature stores, deployment, monitoring, and the full system lifecycle.",
    tags: ["mlops", "production", "engineering"]
  },
  {
    title: "Made With ML",
    author: "Goku Mohandas",
    url: "https://madewithml.com/",
    type: "course", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Free end-to-end production ML course — design, data, modeling, deployment, iteration — with working code for every step.",
    tags: ["mlops", "production", "practice"]
  },
  {
    title: "Full Stack Deep Learning",
    author: "Charles Frye, Sergey Karayev, Josh Tobin",
    url: "https://fullstackdeeplearning.com/",
    type: "course", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Free lectures on the whole lifecycle of ML-powered products — from problem framing through deployment and monitoring.",
    tags: ["mlops", "production", "engineering"]
  },
  {
    title: "Google's Rules of ML",
    author: "Martin Zinkevich (Google)",
    url: "https://developers.google.com/machine-learning/guides/rules-of-ml",
    type: "essay", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "43 hard-won rules for ML engineering. Rule #1 — don't be afraid to launch a product without machine learning — is worth the whole read.",
    tags: ["mlops", "engineering", "wisdom"]
  },

  // ───────────── THEORY & PHILOSOPHY ─────────────
  {
    title: "Minds, Brains, and Programs",
    author: "John Searle (1980)",
    url: "https://home.csulb.edu/~cwallis/382/readings/482/searle.minds.brains.programs.bbs.1980.pdf",
    type: "paper", track: "ai", level: "all", technical: false, free: true,
    desc: "The Chinese Room argument — the strongest classic case that symbol manipulation isn't understanding. Every LLM debate replays this paper.",
    tags: ["philosophy", "landmark paper", "mind"]
  },
  {
    title: "Artificial Intelligence: A Guide for Thinking Humans",
    author: "Melanie Mitchell",
    url: "https://melaniemitchell.me/aibook/",
    type: "book", track: "ai", level: "all", technical: false, free: false,
    desc: "The clearest sceptical tour of what current AI actually does and doesn't understand, from a complexity researcher who's seen the hype cycles.",
    tags: ["philosophy", "critique", "understanding"]
  },
  {
    title: "On the Measure of Intelligence",
    author: "François Chollet (2019)",
    url: "https://arxiv.org/abs/1911.01547",
    type: "paper", track: "ai", level: "advanced", technical: true, free: true,
    desc: "A serious attempt to define intelligence as skill-acquisition efficiency rather than skill itself — the paper behind the ARC benchmark.",
    tags: ["philosophy", "intelligence", "benchmarks"]
  },
  {
    title: "Intelligence Without Representation",
    author: "Rodney Brooks (1991)",
    url: "https://people.csail.mit.edu/brooks/papers/representation.pdf",
    type: "paper", track: "robotics", level: "all", technical: false, free: true,
    desc: "The embodiment manifesto from robotics: intelligence emerges from interaction with the real world, not internal models. The philosophical bridge between the fields.",
    tags: ["philosophy", "embodiment", "landmark paper"]
  },
  {
    title: "Mapping the Mind of a Language Model",
    author: "Anthropic",
    url: "https://www.anthropic.com/research/mapping-mind-language-model",
    type: "essay", track: "ai", level: "intermediate", technical: true, free: true,
    desc: "Interpretability research that found millions of human-legible features inside a production LLM — the empirical answer to 'what's actually in there?'",
    tags: ["interpretability", "research"]
  },
  {
    title: "The Book of Why",
    author: "Judea Pearl & Dana Mackenzie",
    url: "http://bayes.cs.ucla.edu/WHY/",
    type: "book", track: "ai", level: "all", technical: false, free: false,
    desc: "The Turing Award winner's case that correlation-based learning can't reach causal understanding — the sharpest technical critique of pure prediction.",
    tags: ["causality", "philosophy", "statistics"]
  },
  {
    title: "Stanford Encyclopedia of Philosophy: Artificial Intelligence",
    author: "Bringsjord & Govindarajulu",
    url: "https://plato.stanford.edu/entries/artificial-intelligence/",
    type: "essay", track: "ai", level: "all", technical: false, free: true,
    desc: "The rigorous, citation-dense map of every philosophical position on AI — minds, consciousness, ethics, and the arguments for each.",
    tags: ["philosophy", "reference"]
  },

  // ───────────── GOVERNANCE ─────────────
  {
    title: "NIST AI Risk Management Framework",
    author: "NIST",
    url: "https://www.nist.gov/itl/ai-risk-management-framework",
    type: "report", track: "ai", level: "all", technical: false, free: true,
    desc: "The reference scaffold for trustworthy-AI governance — free, readable, and the checklist behind most corporate AI policies.",
    tags: ["governance", "policy", "risk"]
  },
  {
    title: "EU AI Act Explorer",
    author: "Future of Life Institute",
    url: "https://artificialintelligenceact.eu/",
    type: "report", track: "ai", level: "all", technical: false, free: true,
    desc: "Navigable explainer of the regulation shaping global AI compliance — know the risk tiers and what they require.",
    tags: ["governance", "policy", "regulation"]
  },
];
