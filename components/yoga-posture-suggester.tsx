"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, RefreshCw, Loader2 } from "lucide-react"
import { supabase } from "@/lib/supabase"

interface YogaPose {
  name: string
  sanskritName: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  benefits: string[]
  instructions: string[]
  duration: string
  imageQuery: string
}

const yogaPoses: YogaPose[] = [
  {
    name: "Mountain Pose",
    sanskritName: "Tadasana",
    difficulty: "Beginner",
    benefits: ["Improves posture", "Strengthens thighs and ankles", "Increases awareness"],
    instructions: [
      "Stand with feet together, arms at your sides",
      "Ground through all four corners of your feet",
      "Engage your thighs and lift your kneecaps",
      "Draw your shoulders back and down",
      "Breathe deeply and hold",
    ],
    duration: "30-60 seconds",
    imageQuery: "mountain pose yoga silhouette",
  },
  {
    name: "Downward-Facing Dog",
    sanskritName: "Adho Mukha Svanasana",
    difficulty: "Beginner",
    benefits: ["Stretches hamstrings and calves", "Strengthens arms and legs", "Energizes the body"],
    instructions: [
      "Start on hands and knees",
      "Tuck toes and lift hips up and back",
      "Press hands firmly into the mat",
      "Keep spine long and head between arms",
      "Pedal feet to stretch calves",
    ],
    duration: "1-3 minutes",
    imageQuery: "downward dog yoga pose",
  },
  {
    name: "Warrior I",
    sanskritName: "Virabhadrasana I",
    difficulty: "Beginner",
    benefits: ["Builds strength in legs", "Opens hips and chest", "Improves focus and balance"],
    instructions: [
      "Step one foot back about 3-4 feet",
      "Turn back foot slightly outward",
      "Bend front knee to 90 degrees",
      "Raise arms overhead, palms facing",
      "Square hips forward and gaze up",
    ],
    duration: "30-60 seconds each side",
    imageQuery: "warrior one yoga pose",
  },
  {
    name: "Tree Pose",
    sanskritName: "Vrksasana",
    difficulty: "Beginner",
    benefits: ["Improves balance", "Strengthens legs and core", "Calms the mind"],
    instructions: [
      "Stand on one leg, engage your core",
      "Place other foot on inner thigh or calf",
      "Bring hands to prayer position at heart",
      "Find a focal point to help balance",
      "Breathe steadily and hold",
    ],
    duration: "30-60 seconds each side",
    imageQuery: "tree pose yoga balance",
  },
  {
    name: "Child's Pose",
    sanskritName: "Balasana",
    difficulty: "Beginner",
    benefits: ["Relieves stress", "Stretches hips and thighs", "Calms the mind"],
    instructions: [
      "Kneel on the mat, big toes touching",
      "Sit back on your heels",
      "Fold forward, extending arms",
      "Rest forehead on the mat",
      "Breathe deeply and relax",
    ],
    duration: "1-5 minutes",
    imageQuery: "childs pose yoga relaxation",
  },
  {
    name: "Cobra Pose",
    sanskritName: "Bhujangasana",
    difficulty: "Beginner",
    benefits: ["Strengthens spine", "Opens chest and lungs", "Reduces stress"],
    instructions: [
      "Lie face down, legs extended",
      "Place hands under shoulders",
      "Press into hands to lift chest",
      "Keep elbows close to body",
      "Draw shoulders back and breathe",
    ],
    duration: "15-30 seconds",
    imageQuery: "cobra pose yoga backbend",
  },
  {
    name: "Warrior II",
    sanskritName: "Virabhadrasana II",
    difficulty: "Intermediate",
    benefits: ["Builds stamina and concentration", "Opens hips and chest", "Strengthens legs"],
    instructions: [
      "Step feet wide apart",
      "Turn one foot out 90 degrees",
      "Bend front knee over ankle",
      "Extend arms parallel to floor",
      "Gaze over front fingertips",
    ],
    duration: "30-60 seconds each side",
    imageQuery: "warrior two yoga pose strength",
  },
  {
    name: "Triangle Pose",
    sanskritName: "Trikonasana",
    difficulty: "Intermediate",
    benefits: ["Stretches legs and spine", "Opens chest and shoulders", "Improves digestion"],
    instructions: [
      "Stand with feet wide apart",
      "Turn one foot out 90 degrees",
      "Extend arms parallel to floor",
      "Reach forward and down to shin or floor",
      "Stack shoulders and gaze up",
    ],
    duration: "30-60 seconds each side",
    imageQuery: "triangle pose yoga stretch",
  },
  {
    name: "Pigeon Pose",
    sanskritName: "Eka Pada Rajakapotasana",
    difficulty: "Intermediate",
    benefits: ["Opens hips deeply", "Stretches hip flexors", "Releases tension"],
    instructions: [
      "From downward dog, bring one knee forward",
      "Slide back leg straight behind you",
      "Square hips to the front",
      "Fold forward over front leg",
      "Breathe into any tightness",
    ],
    duration: "1-3 minutes each side",
    imageQuery: "pigeon pose yoga hip opener",
  },
  {
    name: "Crow Pose",
    sanskritName: "Bakasana",
    difficulty: "Advanced",
    benefits: ["Builds arm and core strength", "Improves balance", "Increases focus"],
    instructions: [
      "Squat with hands on mat, shoulder-width",
      "Place knees on back of upper arms",
      "Shift weight forward onto hands",
      "Lift feet off the ground",
      "Hold and breathe steadily",
    ],
    duration: "10-30 seconds",
    imageQuery: "crow pose yoga arm balance",
  },
  {
    name: "Headstand",
    sanskritName: "Sirsasana",
    difficulty: "Advanced",
    benefits: ["Improves circulation", "Strengthens core and arms", "Calms the mind"],
    instructions: [
      "Kneel and interlace fingers on mat",
      "Place crown of head on mat",
      "Walk feet toward head",
      "Engage core and lift legs up",
      "Hold with steady breathing",
    ],
    duration: "30 seconds to 5 minutes",
    imageQuery: "headstand yoga inversion",
  },
  {
    name: "Wheel Pose",
    sanskritName: "Urdhva Dhanurasana",
    difficulty: "Advanced",
    benefits: ["Opens chest and shoulders", "Strengthens arms and legs", "Energizes the body"],
    instructions: [
      "Lie on back, bend knees, feet hip-width",
      "Place hands by ears, fingers toward shoulders",
      "Press into hands and feet to lift",
      "Straighten arms and lift hips high",
      "Breathe deeply in the backbend",
    ],
    duration: "5-15 seconds",
    imageQuery: "wheel pose yoga backbend",
  },
]

export function YogaPostureSuggester() {
  const [currentPose, setCurrentPose] = useState<YogaPose | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [poses, setPoses] = useState<YogaPose[]>(yogaPoses)
  const [isLoadingPoses, setIsLoadingPoses] = useState(true)

  // Fetch poses from Supabase on component mount
  useEffect(() => {
    const fetchPoses = async () => {
      // If Supabase is not configured, use hardcoded data
      if (!supabase) {
        setPoses(yogaPoses)
        setIsLoadingPoses(false)
        return
      }

      try {
        const { data, error } = await supabase
          .from('yoga_poses')
          .select('*')
          .order('name')

        if (error) {
          console.warn('Error fetching poses from Supabase, using hardcoded data:', error)
          setPoses(yogaPoses)
        } else if (data && data.length > 0) {
          // Transform Supabase data to match our interface
          const transformedPoses: YogaPose[] = data.map((pose) => ({
            name: pose.name,
            sanskritName: pose.sanskrit_name,
            difficulty: pose.difficulty,
            benefits: pose.benefits,
            instructions: pose.instructions,
            duration: pose.duration,
            imageQuery: pose.image_query,
          }))
          setPoses(transformedPoses)
        } else {
          // No data in Supabase, use hardcoded data
          setPoses(yogaPoses)
        }
      } catch (err) {
        console.warn('Error connecting to Supabase, using hardcoded data:', err)
        setPoses(yogaPoses)
      } finally {
        setIsLoadingPoses(false)
      }
    }

    fetchPoses()
  }, [])

  // Simple hash function to generate consistent image IDs
  const getImageId = (text: string): number => {
    let hash = 0
    for (let i = 0; i < text.length; i++) {
      const char = text.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash // Convert to 32bit integer
    }
    return Math.abs(hash)
  }

  const getRandomPose = () => {
    setIsAnimating(true)
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * poses.length)
      setCurrentPose(poses[randomIndex])
      setIsAnimating(false)
    }, 300)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-accent text-accent-foreground"
      case "Intermediate":
        return "bg-primary text-primary-foreground"
      case "Advanced":
        return "bg-muted text-muted-foreground"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">Yoga Posture Suggester</h1>
          <p className="text-lg md:text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Discover your next yoga pose. Each suggestion includes detailed instructions and benefits.
          </p>
        </div>

        {/* Main Card */}
        {!currentPose ? (
          <Card className="p-8 md:p-12 text-center space-y-6">
            <div className="w-20 h-20 mx-auto bg-secondary rounded-full flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-primary" />
            </div>
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-semibold">Begin Your Practice</h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                Click the button below to receive a random yoga posture suggestion
              </p>
            </div>
            <Button size="lg" onClick={getRandomPose} className="mt-4">
              <Sparkles className="w-5 h-5 mr-2" />
              Suggest a Pose
            </Button>
          </Card>
        ) : (
          <div
            className={`transition-all duration-300 ${isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
          >
            <Card className="overflow-hidden">
              {/* Image Section */}
              <div className="relative h-64 md:h-80 bg-secondary flex items-center justify-center overflow-hidden">
                <img
                  src={`https://picsum.photos/seed/${getImageId(currentPose.name)}/800/400`}
                  alt={currentPose.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to placeholder if image fails to load
                    e.currentTarget.src = "/placeholder.jpg"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <Badge className={`${getDifficultyColor(currentPose.difficulty)} mb-2`}>
                    {currentPose.difficulty}
                  </Badge>
                  <h2 className="text-3xl md:text-4xl font-bold text-card-foreground">{currentPose.name}</h2>
                  <p className="text-lg text-muted-foreground italic">{currentPose.sanskritName}</p>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 md:p-8 space-y-6">
                {/* Duration */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Duration:</span>
                  <span>{currentPose.duration}</span>
                </div>

                {/* Benefits */}
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold">Benefits</h3>
                  <ul className="space-y-2">
                    {currentPose.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2 text-muted-foreground">
                        <span className="text-primary mt-1">•</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Instructions */}
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold">Instructions</h3>
                  <ol className="space-y-3">
                    {currentPose.instructions.map((instruction, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </span>
                        <span className="text-muted-foreground pt-0.5">{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Action Button */}
                <div className="pt-4">
                  <Button onClick={getRandomPose} size="lg" className="w-full" disabled={isAnimating}>
                    <RefreshCw className={`w-5 h-5 mr-2 ${isAnimating ? "animate-spin" : ""}`} />
                    Suggest Another Pose
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Footer Note */}
        <p className="text-center text-sm text-muted-foreground">
          Always listen to your body and consult with a qualified instructor before trying new poses
        </p>
      </div>
    </div>
  )
}
