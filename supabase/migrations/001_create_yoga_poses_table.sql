-- Create yoga_poses table
CREATE TABLE IF NOT EXISTS public.yoga_poses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  sanskrit_name TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  benefits TEXT[] NOT NULL,
  instructions TEXT[] NOT NULL,
  duration TEXT NOT NULL,
  image_query TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.yoga_poses ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access" ON public.yoga_poses
  FOR SELECT
  USING (true);

-- Create index on difficulty for faster queries
CREATE INDEX IF NOT EXISTS idx_yoga_poses_difficulty ON public.yoga_poses(difficulty);

-- Insert initial yoga poses data
INSERT INTO public.yoga_poses (name, sanskrit_name, difficulty, benefits, instructions, duration, image_query)
VALUES
  (
    'Mountain Pose',
    'Tadasana',
    'Beginner',
    ARRAY['Improves posture', 'Strengthens thighs and ankles', 'Increases awareness'],
    ARRAY[
      'Stand with feet together, arms at your sides',
      'Ground through all four corners of your feet',
      'Engage your thighs and lift your kneecaps',
      'Draw your shoulders back and down',
      'Breathe deeply and hold'
    ],
    '30-60 seconds',
    'mountain pose yoga silhouette'
  ),
  (
    'Downward-Facing Dog',
    'Adho Mukha Svanasana',
    'Beginner',
    ARRAY['Stretches hamstrings and calves', 'Strengthens arms and legs', 'Energizes the body'],
    ARRAY[
      'Start on hands and knees',
      'Tuck toes and lift hips up and back',
      'Press hands firmly into the mat',
      'Keep spine long and head between arms',
      'Pedal feet to stretch calves'
    ],
    '1-3 minutes',
    'downward dog yoga pose'
  ),
  (
    'Warrior I',
    'Virabhadrasana I',
    'Beginner',
    ARRAY['Builds strength in legs', 'Opens hips and chest', 'Improves focus and balance'],
    ARRAY[
      'Step one foot back about 3-4 feet',
      'Turn back foot slightly outward',
      'Bend front knee to 90 degrees',
      'Raise arms overhead, palms facing',
      'Square hips forward and gaze up'
    ],
    '30-60 seconds each side',
    'warrior one yoga pose'
  ),
  (
    'Tree Pose',
    'Vrksasana',
    'Beginner',
    ARRAY['Improves balance', 'Strengthens legs and core', 'Calms the mind'],
    ARRAY[
      'Stand on one leg, engage your core',
      'Place other foot on inner thigh or calf',
      'Bring hands to prayer position at heart',
      'Find a focal point to help balance',
      'Breathe steadily and hold'
    ],
    '30-60 seconds each side',
    'tree pose yoga balance'
  ),
  (
    'Child''s Pose',
    'Balasana',
    'Beginner',
    ARRAY['Relieves stress', 'Stretches hips and thighs', 'Calms the mind'],
    ARRAY[
      'Kneel on the mat, big toes touching',
      'Sit back on your heels',
      'Fold forward, extending arms',
      'Rest forehead on the mat',
      'Breathe deeply and relax'
    ],
    '1-5 minutes',
    'childs pose yoga relaxation'
  ),
  (
    'Cobra Pose',
    'Bhujangasana',
    'Beginner',
    ARRAY['Strengthens spine', 'Opens chest and lungs', 'Reduces stress'],
    ARRAY[
      'Lie face down, legs extended',
      'Place hands under shoulders',
      'Press into hands to lift chest',
      'Keep elbows close to body',
      'Draw shoulders back and breathe'
    ],
    '15-30 seconds',
    'cobra pose yoga backbend'
  ),
  (
    'Warrior II',
    'Virabhadrasana II',
    'Intermediate',
    ARRAY['Builds stamina and concentration', 'Opens hips and chest', 'Strengthens legs'],
    ARRAY[
      'Step feet wide apart',
      'Turn one foot out 90 degrees',
      'Bend front knee over ankle',
      'Extend arms parallel to floor',
      'Gaze over front fingertips'
    ],
    '30-60 seconds each side',
    'warrior two yoga pose strength'
  ),
  (
    'Triangle Pose',
    'Trikonasana',
    'Intermediate',
    ARRAY['Stretches legs and spine', 'Opens chest and shoulders', 'Improves digestion'],
    ARRAY[
      'Stand with feet wide apart',
      'Turn one foot out 90 degrees',
      'Extend arms parallel to floor',
      'Reach forward and down to shin or floor',
      'Stack shoulders and gaze up'
    ],
    '30-60 seconds each side',
    'triangle pose yoga stretch'
  ),
  (
    'Pigeon Pose',
    'Eka Pada Rajakapotasana',
    'Intermediate',
    ARRAY['Opens hips deeply', 'Stretches hip flexors', 'Releases tension'],
    ARRAY[
      'From downward dog, bring one knee forward',
      'Slide back leg straight behind you',
      'Square hips to the front',
      'Fold forward over front leg',
      'Breathe into any tightness'
    ],
    '1-3 minutes each side',
    'pigeon pose yoga hip opener'
  ),
  (
    'Crow Pose',
    'Bakasana',
    'Advanced',
    ARRAY['Builds arm and core strength', 'Improves balance', 'Increases focus'],
    ARRAY[
      'Squat with hands on mat, shoulder-width',
      'Place knees on back of upper arms',
      'Shift weight forward onto hands',
      'Lift feet off the ground',
      'Hold and breathe steadily'
    ],
    '10-30 seconds',
    'crow pose yoga arm balance'
  ),
  (
    'Headstand',
    'Sirsasana',
    'Advanced',
    ARRAY['Improves circulation', 'Strengthens core and arms', 'Calms the mind'],
    ARRAY[
      'Kneel and interlace fingers on mat',
      'Place crown of head on mat',
      'Walk feet toward head',
      'Engage core and lift legs up',
      'Hold with steady breathing'
    ],
    '30 seconds to 5 minutes',
    'headstand yoga inversion'
  ),
  (
    'Wheel Pose',
    'Urdhva Dhanurasana',
    'Advanced',
    ARRAY['Opens chest and shoulders', 'Strengthens arms and legs', 'Energizes the body'],
    ARRAY[
      'Lie on back, bend knees, feet hip-width',
      'Place hands by ears, fingers toward shoulders',
      'Press into hands and feet to lift',
      'Straighten arms and lift hips high',
      'Breathe deeply in the backbend'
    ],
    '5-15 seconds',
    'wheel pose yoga backbend'
  )
ON CONFLICT DO NOTHING;

