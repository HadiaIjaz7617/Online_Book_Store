
import React from 'react';
import { useParams } from 'react-router-dom';
import '../style/BlogDetail.css'
import img1 from '../images/child.webp';
import img2 from '../images/readbooks.jpeg';
import img3 from '../images/reading.webp';
import img4 from '../images/consistency.jpeg';
import img5 from '../images/kids.jpeg';
import img6 from '../images/screens.jpeg';
import img7 from '../images/bookshelf.webp';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';


const blogs = [
 {
  id: '1',
  image: img1,
  title: 'Why reading is important for our children?',
  date: 'June 5, 2025',
  content: `Reading is more than just a school subject — it is a lifelong skill that plays a vital role in a child’s overall development. Whether it's bedtime stories, colorful picture books, or engaging chapter novels, reading shapes a child’s mind and future in powerful ways.

1. Boosts Brain Development  
From an early age, reading helps build neural connections in the brain. As children listen to stories or read books themselves, they learn to process language, understand context, and think critically. Regular reading improves memory, attention span, and focus.

2. Enhances Vocabulary and Language Skills  
Books introduce children to a wide variety of words and sentence structures that they may not encounter in everyday conversation. This exposure:
- Increases vocabulary
- Improves grammar and sentence formation
- Strengthens communication skills

3. Stimulates Imagination and Creativity  
Reading activates the imagination. As children visualize characters, settings, and events, they start to dream, create, and explore ideas. This fuels creativity and inspires storytelling, drawing, writing, and role play.

4. Builds Empathy and Emotional Intelligence  
Books help children see the world through others’ eyes. By reading about different cultures, emotions, and experiences, they learn compassion and understanding. This makes them more emotionally aware and sensitive to others.

5. Improves Academic Performance  
Strong readers are more confident learners. Reading supports success in all subjects — not just language arts. From understanding math problems to reading science experiments or history texts, literacy is the foundation for school achievement.

6. Encourages Focus and Patience  
In a world of constant distractions, reading teaches children how to sit still, concentrate, and engage deeply with one activity. This focus helps them complete tasks and develop self-discipline.

7. Strengthens Parent-Child Bond  
Reading together creates special moments of connection. It offers comfort, builds trust, and opens up opportunities for discussion. These shared experiences make reading a cherished family habit.

Final Thoughts  
Helping children develop a love for reading is one of the greatest gifts we can give them. It opens doors to knowledge, empathy, imagination, and lifelong success. Whether it's five minutes before bed or a weekend trip to the library — every moment spent reading matters.

"Today a reader, tomorrow a leader." — Margaret Fuller`
},

  {
  id: '2',
  image: img2,
  title: 'What books we should read in 2025?',
  date: 'June 7, 2025',
  content: `As the world around us continues to evolve, so does the way we think, feel, and grow. Reading is one of the most effective ways to stay updated, inspired, and emotionally balanced. In 2025, the reading landscape is filled with powerful stories, helpful knowledge, and eye-opening perspectives. Whether you're a teen, an adult, or a lifelong learner, here are the books you should add to your reading list this year.

📚 1. Books that Reflect the Modern World:
- “The Climate Book” by Greta Thunberg
- “Maybe You Should Talk to Someone” by Lori Gottlieb
- “Life 3.0” by Max Tegmark

👪 2. Books for Personal Growth and Self-Discovery:
- “Atomic Habits” by James Clear
- “The Power of Now” by Eckhart Tolle
- “Think Like a Monk” by Jay Shetty

🧠 3. Books to Spark Creativity & Imagination:
- “The Midnight Library” by Matt Haig
- “Tomorrow, and Tomorrow, and Tomorrow” by Gabrielle Zevin
- “Lessons in Chemistry” by Bonnie Garmus

🌍 4. Books from Diverse Voices:
- “Homegoing” by Yaa Gyasi
- “Pachinko” by Min Jin Lee
- “Crying in H Mart” by Michelle Zauner

📖 5. Children & Teens — Future Readers:
- “Wonder” by R.J. Palacio
- “Diary of a Wimpy Kid” series
- “Goodnight Stories for Rebel Girls”

🎯 Final Thought:
Reading in 2025 isn’t just a hobby — it’s a necessity for growth, awareness, and joy. The right books can help us understand our world better, connect with others deeply, and become more thoughtful individuals.

"A reader lives a thousand lives before he dies. The man who never reads lives only one." — George R.R. Martin`,
}
,
  {
  id: '3',
  image: img3,
  title: 'Benefits of reading: Smart, Diligent, Happy',
  date: 'June 9, 2025',
  content: `Reading is more than just a hobby — it's a powerful tool that shapes our minds, emotions, and habits. Here’s how reading can make you smarter, more diligent, and happier in everyday life.

🧠 Smart: 
Reading exposes you to new vocabulary, facts, and ways of thinking. Whether it’s fiction or non-fiction, every page improves comprehension, critical thinking, and general knowledge. Studies show that regular readers have sharper memory and stronger focus.

💪 Diligent: 
Good reading habits develop discipline. Setting time aside for reading every day builds consistency and patience. It trains your brain to focus, avoid distractions, and finish what you start — skills that help in studies and work.

😊 Happy:
Reading also boosts emotional well-being. It reduces stress, helps you unwind, and even strengthens empathy by letting you experience life through someone else’s eyes. Books offer comfort, inspiration, and a sense of escape when needed.

✨ Final Thought:
In a fast-paced digital world, reading slows you down in the best way. It grounds your mind, enriches your thinking, and leaves you feeling accomplished. Whether you're reading for learning or joy — books truly make life better.

Make time for reading — your smarter, calmer, and more focused self will thank you.`,
}
,
{
  id: '4',
  image: img4,
  title: 'How to build a daily reading habit',
  date: 'June 10, 2025',
  content: `Building a daily reading habit doesn't require drastic life changes. It's all about consistency, mindset, and making reading enjoyable. Here’s how you can develop a strong and lasting reading habit, even with a busy schedule.

📌 1. Set a Small, Realistic Goal  
Start with just 10–15 minutes a day. Don’t force yourself to read a full chapter or dozens of pages. The goal is to build consistency, not volume. Once the habit is established, the time will naturally increase.

📖 2. Create a Dedicated Reading Space  
Having a cozy corner or quiet nook for reading can make the experience feel more intentional and inviting. Add a soft chair, good lighting, and keep your current book within reach.

⏰ 3. Choose a Regular Time  
Whether it's morning, lunch break, or bedtime, associate reading with a specific time of day. Routine creates rhythm — your mind will begin to expect that time as “reading time.”

📱 4. Replace Screen Time with Book Time  
Instead of scrolling on your phone before bed or during idle moments, pick up a book. Keep one in your bag or use an e-reader app to take advantage of free moments.

📝 5. Track Your Progress  
Use a reading tracker or journal to mark off each day you read. Seeing your progress can motivate you to keep going and build momentum.

📚 6. Read What You Enjoy  
Don’t feel pressured to read only “serious” books. Whether it’s fantasy, graphic novels, biographies, or romance — if it keeps you turning the pages, it’s working.

👯 7. Join a Reading Group or Challenge  
Reading with others adds accountability and community. Online book clubs or social media reading challenges can motivate you to keep up and share thoughts.

💡 Final Thought  
Reading doesn’t have to be a task — it can become a joy. By making it part of your routine, choosing books that excite you, and celebrating small wins, you’ll turn reading into a habit that improves your mind and relaxes your soul.

“A reader today, a leader tomorrow.”`,
},
{
  id: '5',
  image: img5,
  title: 'Top 5 children’s books of the decade',
  date: 'June 11, 2025',
  content: `Children's literature has seen a beautiful transformation over the past decade — filled with stories that entertain, educate, and empower. Here are the top 5 children’s books from the past 10 years that have captured hearts around the world and left a lasting impact.

📗 1. *Wonder* by R.J. Palacio  
A powerful and compassionate story about a boy with facial differences navigating school and friendships. “Wonder” teaches kids the importance of kindness, empathy, and courage.

📘 2. *The One and Only Ivan* by Katherine Applegate  
Inspired by a true story, this tale of a captive gorilla and his friendships with other animals offers deep lessons on friendship, freedom, and the power of hope.

📙 3. *The Wild Robot* by Peter Brown  
A mix of technology and nature, this book follows a robot named Roz who wakes up on a remote island and learns to survive and thrive. It sparks curiosity about nature and emotion in machines.

📒 4. *Ada Twist, Scientist* by Andrea Beaty  
Perfect for curious minds, this book follows Ada, a young girl with endless questions and a passion for science. It celebrates diversity and encourages kids to explore STEM.

📕 5. *Harry Potter and the Philosopher’s Stone (Illustrated Edition)*  
While the Harry Potter series began earlier, the illustrated editions brought the magic back to life for a new generation. These editions make reading more visual and immersive for young readers.

🎯 Final Thought:  
These books go beyond just fun stories — they build character, imagination, and lifelong reading habits. Whether you're a parent, teacher, or librarian, introducing these books can leave a positive impact on a child’s development.

“There are many little ways to enlarge your child’s world. Love of books is the best of all.” — Jacqueline Kennedy Onassis`
}
,
{
  id: '6',
  image: img6,
  title: 'Reading vs screen time for kids',
  date: 'June 12, 2025',
  content: `
    In a world dominated by screens, it's becoming more important than ever to strike the right balance between digital media and traditional activities like reading. For children especially, this balance can shape their mental, emotional, and academic development.

    📖 Reading: A Workout for the Brain  
    When children read, they engage multiple areas of the brain — decoding words, processing language, visualizing scenes, and interpreting emotions. This mental exercise:
    - Strengthens memory and attention  
    - Enhances vocabulary and language development  
    - Builds imagination and emotional intelligence  

    📱 Screen Time: Instant Gratification  
    Screen-based content (like videos or games) often delivers fast-paced, highly stimulating entertainment. While it can be fun, too much of it:
    - Reduces attention span  
    - Can delay speech and social development (especially in young kids)  
    - Often encourages passive consumption instead of active thinking  

    <p><strong>🔄 Key Differences:</strong></p>
    <table border="1" cellspacing="0" cellpadding="8" style="border-collapse: collapse; width: 100%;">
      <thead>
        <tr>
          <th>Aspect</th>
          <th>Reading</th>
          <th>Screen Time</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Brain Engagement</td>
          <td>Deep processing, imagination</td>
          <td>Fast input, low reflection</td>
        </tr>
        <tr>
          <td>Focus</td>
          <td>Requires sustained attention</td>
          <td>Frequent distractions</td>
        </tr>
        <tr>
          <td>Learning</td>
          <td>Active comprehension</td>
          <td>Often passive viewing</td>
        </tr>
        <tr>
          <td>Sleep Impact</td>
          <td>Calming before bedtime</td>
          <td>Blue light disrupts sleep cycles</td>
        </tr>
      </tbody>
    </table>

    👪 <strong>What Parents Can Do:</strong>  
    - Set screen time limits, especially before bed  
    - Read with your child daily (even 10 minutes helps!)  
    - Create a cozy reading space at home  
    - Choose educational and age-appropriate content when screen time is allowed  

    📌 <strong>Final Thought:</strong>  
    Screens are here to stay — and they can be helpful in moderation. But when it comes to developing strong thinking, emotional awareness, and academic skills, reading still wins. The stories children read today build the minds they'll use tomorrow.  

    <em>"Children are made readers on the laps of their parents." — Emilie Buchwald</em>
  `
}
,
{
  id: '7',
  image: img7,
  title: 'Must-read classics for teenagers',
  date: 'June 13, 2025',
  content: `In an age of fast-paced trends and ever-changing digital content, classic literature provides timeless lessons, rich language, and deep insight into the human experience. Introducing teenagers to classic books helps build empathy, critical thinking, and a love for powerful storytelling.

📚 Why Read the Classics?
Classic books have survived generations because they explore universal themes — identity, courage, justice, love, and growth — that remain relevant today. They also challenge young readers to think deeply, question society, and understand history.

📖 Must-Read Classics for Teens:

1. **"To Kill a Mockingbird" by Harper Lee**  
A powerful novel about racial injustice, courage, and morality through the eyes of a young girl.

2. **"The Diary of a Young Girl" by Anne Frank**  
An intimate look into the thoughts of a Jewish girl hiding during WWII — raw, honest, and moving.

3. **"1984" by George Orwell**  
A chilling look at totalitarianism and loss of freedom — ideal for older teens curious about politics and society.

4. **"The Catcher in the Rye" by J.D. Salinger**  
A journey through teenage confusion and rebellion — raw, real, and still relatable.

5. **"Pride and Prejudice" by Jane Austen**  
Romance, wit, and strong female characters — a must-read for teens exploring relationships and society.

6. **"Of Mice and Men" by John Steinbeck**  
A short, poignant novel about dreams, friendship, and hardship in 1930s America.

7. **"Lord of the Flies" by William Golding**  
A psychological tale of survival and human nature — especially impactful for group reading and discussion.

🧠 Benefits of Introducing Classics to Teens:
- Improves reading comprehension and vocabulary  
- Sparks thoughtful conversations  
- Encourages reflection on moral and social issues  
- Builds cultural and literary awareness

🎯 Final Thought:  
Classics offer more than just old stories — they offer wisdom. By placing timeless literature on your teen’s bookshelf, you’re giving them tools to think deeply, feel deeply, and live more thoughtfully.

"A classic is a book that has never finished saying what it has to say." — Italo Calvino`
}
,

];

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const blog = blogs.find(b => b.id === id);

  if (!blog) return <h2>Blog not found!</h2>;

  return (
    <div className="blog-detail">
        <button className="back-button" onClick={() => navigate(-1)}>
  <FaArrowLeft /> Back
</button>

      <div className="blog-header">
        <h2>{blog.title}</h2>
        <div className="blog-meta">
          <p><strong>Author:</strong> Admin</p>
          <p>{blog.date}</p>
        </div>
      </div>
      <img src={blog.image} alt={blog.title} className="blog-image" />
      <div
  className="blog-content"
  dangerouslySetInnerHTML={{ __html: blog.content }}
/>

    </div>
  );
};

export default BlogDetail;
