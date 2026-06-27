// seeds/seedBlog.js
const mongoose = require('mongoose');
const BlogPost = require('../models/BlogPost');
const Company = require('../models/Company');
const User = require('../models/User');
require('dotenv').config();

const seedBlog = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/Hire');
    console.log('✅ Connected to MongoDB');

    // Get first user as author
    const user = await User.findOne();
    if (!user) {
      console.log('❌ No user found. Please create a user first.');
      process.exit(1);
    }
    console.log(`👤 Using author: ${user.name} (${user._id})`);

    // Get all companies
    const companies = await Company.find();
    console.log(`📊 Found ${companies.length} companies`);

    if (companies.length === 0) {
      console.log('⚠️ No companies found. Please run seedCompanies.js first.');
      process.exit(1);
    }

    // Delete existing blog posts (optional)
    // await BlogPost.deleteMany({});
    // console.log('🗑️ Deleted existing blog posts');

    // ============================================
    // CREATE BLOG POSTS FOR EACH COMPANY
    // ============================================
    const blogPosts = [];

    for (const company of companies) {
      // Check if post already exists for this company
      const existingPost = await BlogPost.findOne({ 
        company: company._id,
        title: { $regex: company.name, $options: 'i' }
      });

      if (existingPost) {
        console.log(`⏭️ Post for ${company.name} already exists, skipping...`);
        continue;
      }

      const postData = {
        title: `${company.name}: Leading the ${company.industry} Sector in Somalia`,
        excerpt: `Discover how ${company.name} is revolutionizing the ${company.industry} industry in Somalia with innovative solutions, exceptional service, and a commitment to excellence. With over ${company.employees} employees and ${company.jobs} open positions, they are one of the top employers in the region.`,
        content: `
# ${company.name}

${company.description || `${company.name} has been at the forefront of the ${company.industry} sector in Somalia. With a strong commitment to quality and innovation, the company has established itself as a leader in the industry.`}

## Career Opportunities

${company.name} currently has **${company.jobs}** open positions across various departments. The company offers competitive salaries, comprehensive benefits, and excellent career growth opportunities.

### Benefits Include:
${company.benefits?.map(b => `- ${b}`).join('\n') || '- Competitive Salary\n- Health Insurance\n- Career Development'}

## Why Work at ${company.name}?

- **Industry Leader**: Work at one of the most respected companies in Somalia
- **Career Growth**: Excellent opportunities for professional development
- **Great Benefits**: Comprehensive compensation package
- **Positive Culture**: Supportive and collaborative work environment

## How to Apply

Visit the company website or check HireHub for current openings.

${company.website ? `**Website:** ${company.website}` : ''}
${company.email ? `**Email:** ${company.email}` : ''}
${company.phone ? `**Phone:** ${company.phone}` : ''}
        `,
        category: 'company-news',
        company: company._id,
        companyName: company.name,
        companyLogo: company.logo || company.name?.charAt(0) || 'C',
        author: user._id,
        authorName: user.name,
        authorRole: company.employer ? 'HR Manager' : 'Contributor',
        authorAvatar: user.name?.charAt(0) || 'U',
        tags: [company.industry, 'Career', 'Somalia', 'Jobs'],
        featured: company.isFeatured || company.rating > 4.5,
        readTime: Math.floor(Math.random() * 4) + 4,
        published: true
      };

      blogPosts.push(postData);
    }

    // ============================================
    // CREATE ADDITIONAL CAREER ADVICE POSTS
    // ============================================
    const additionalPosts = [
      {
        title: 'Top 5 In-Demand Skills for 2024 in Somalia',
        excerpt: 'Discover the most sought-after skills that will make you stand out to top employers in Somalia\'s growing job market.',
        content: `
# Top 5 In-Demand Skills for 2024

The job market in Somalia is evolving rapidly. Employers are looking for candidates who can adapt to changing technologies and business needs. Here are the top 5 skills that are in high demand:

## 1. Digital Literacy
- Proficiency in Microsoft Office
- Basic coding and web skills
- Social media management

## 2. Communication Skills
- English and Somali language proficiency
- Professional writing and speaking
- Customer service excellence

## 3. Leadership & Management
- Team management
- Project coordination
- Problem-solving abilities

## 4. Technical Skills
- Software development
- Data analysis
- IT support

## 5. Adaptability
- Willingness to learn
- Flexibility in work arrangements
- Problem-solving mindset

## How to Develop These Skills

- Take online courses (Coursera, Udemy)
- Attend workshops and training
- Gain practical experience through internships
- Network with professionals in your field
        `,
        category: 'career-advice',
        companyName: 'HireHub',
        companyLogo: 'H',
        author: user._id,
        authorName: user.name,
        authorRole: 'Career Coach',
        authorAvatar: user.name?.charAt(0) || 'U',
        tags: ['Skills', 'Career Development', 'Somalia'],
        featured: true,
        readTime: 6
      },
      {
        title: 'How to Ace Your Job Interview in Somalia',
        excerpt: 'Essential tips and strategies for mastering job interviews with Somali employers. Understand the cultural context and what interviewers are really looking for.',
        content: `
# How to Ace Your Job Interview in Somalia

Job interviews in Somalia have unique cultural aspects that you need to understand. Here's a comprehensive guide to help you succeed:

## Before the Interview

### Research the Company
- Visit their website
- Understand their products/services
- Learn about their company culture

### Prepare Your Answers
- Practice common interview questions
- Prepare examples of your achievements
- Know your CV inside and out

### Dress Professionally
- Business attire is recommended
- Be neat and well-groomed
- Arrive 15 minutes early

## During the Interview

### Make a Great First Impression
- Firm handshake
- Eye contact
- Confident greeting

### Answer Questions Effectively
- Be honest and concise
- Use the STAR method for behavioral questions
- Ask thoughtful questions

### Cultural Considerations
- Respect for elders and authority
- Be polite and humble
- Show enthusiasm and commitment

## After the Interview

- Send a thank-you note
- Follow up within 3-5 days
- Reflect on your performance

## Common Questions to Expect

1. "Tell me about yourself"
2. "Why do you want to work here?"
3. "What are your strengths and weaknesses?"
4. "Where do you see yourself in 5 years?"
5. "Why should we hire you?"

## Tips for Success

- Be confident but not arrogant
- Show genuine interest in the company
- Demonstrate your skills with examples
- Stay positive throughout the process
        `,
        category: 'interview-tips',
        companyName: 'HireHub',
        companyLogo: 'H',
        author: user._id,
        authorName: user.name,
        authorRole: 'HR Consultant',
        authorAvatar: user.name?.charAt(0) || 'U',
        tags: ['Interview', 'Tips', 'Career'],
        featured: true,
        readTime: 8
      },
      {
        title: 'Work-Life Balance: Tips for Somali Professionals',
        excerpt: 'Learn how to maintain a healthy work-life balance while building your career in Somalia\'s fast-paced work environment.',
        content: `
# Work-Life Balance: Tips for Somali Professionals

Maintaining a healthy work-life balance is essential for long-term career success and personal well-being. Here are practical tips for Somali professionals:

## Set Clear Boundaries

- Define your working hours
- Learn to say no to non-essential tasks
- Don't check work emails during personal time

## Prioritize Your Health

- Regular exercise
- Eat healthy meals
- Get enough sleep
- Take breaks during work hours

## Manage Your Time Effectively

- Use a daily planner
- Prioritize important tasks
- Avoid procrastination
- Delegate when possible

## Spend Quality Time with Family

- Schedule family time
- Be present when with loved ones
- Create meaningful traditions

## Pursue Personal Interests

- Hobbies and passions
- Continuing education
- Community involvement

## Remember:

- Your health is your greatest asset
- It's okay to take time off
- Balance leads to better productivity
- Your career is a marathon, not a sprint
        `,
        category: 'workplace',
        companyName: 'HireHub',
        companyLogo: 'H',
        author: user._id,
        authorName: user.name,
        authorRole: 'Wellness Coach',
        authorAvatar: user.name?.charAt(0) || 'U',
        tags: ['Work-Life Balance', 'Wellness', 'Productivity'],
        featured: false,
        readTime: 5
      },
      {
        title: 'How to Write a Resume That Gets You Hired',
        excerpt: 'Learn the secrets to creating a standout resume that will catch the attention of Somali employers and land you more interviews.',
        content: `
# How to Write a Resume That Gets You Hired

Your resume is your first impression on employers. Here's how to make it count:

## Essential Resume Sections

### 1. Contact Information
- Full name
- Phone number
- Professional email
- LinkedIn profile

### 2. Professional Summary
- Brief overview of your experience
- Key skills and achievements
- Career goals

### 3. Work Experience
- List in reverse chronological order
- Include achievements, not just duties
- Use action verbs

### 4. Education
- Degrees and certifications
- Relevant coursework
- Academic achievements

### 5. Skills
- Technical skills
- Language skills
- Soft skills

## Tips for Success

### Keep It Concise
- 1-2 pages maximum
- Use bullet points
- Be specific and relevant

### Tailor to the Job
- Customize for each application
- Highlight relevant experience
- Match keywords from job description

### Use Strong Language
- Use action verbs
- Quantify achievements
- Show, don't just tell

### Proofread Carefully
- Check for spelling errors
- Ensure consistent formatting
- Have someone else review it

## Common Mistakes to Avoid

- Too long or too short
- Generic content
- Typos and errors
- Including irrelevant information
- Not highlighting achievements
        `,
        category: 'resume-tips',
        companyName: 'HireHub',
        companyLogo: 'H',
        author: user._id,
        authorName: user.name,
        authorRole: 'Career Advisor',
        authorAvatar: user.name?.charAt(0) || 'U',
        tags: ['Resume', 'CV', 'Job Search'],
        featured: false,
        readTime: 7
      },
      {
        title: 'Successful Somali Companies: Stories of Growth',
        excerpt: 'Learn how leading Somali companies have grown and created jobs in the region. These success stories will inspire your career journey.',
        content: `
# Successful Somali Companies: Stories of Growth

Somalia's business landscape has seen remarkable growth in recent years. Here are inspiring stories of companies that have made a difference:

## Leading Employers in Somalia

### Telecommunications
- Hormuud Telecom
- Golis Telecom
- Somtel

### Banking & Finance
- Dahabshiil Group
- Premier Bank
- Salaam Somali Bank

### Technology
- Somalia Tech Solutions
- Innovate Somalia
- Somali Digital Academy

### Healthcare
- Erdoğan Hospital
- Somali National Hospital
- Mogadishu General Hospital

## What Makes These Companies Successful?

### Innovation
- Embracing technology
- Developing new products
- Improving services

### Customer Focus
- Understanding customer needs
- Providing excellent service
- Building trust

### Employee Development
- Investing in training
- Career growth opportunities
- Positive work culture

### Community Impact
- Creating jobs
- Supporting local communities
- Economic development

## Lessons for Your Career

- Focus on continuous learning
- Be adaptable and innovative
- Build strong networks
- Commit to excellence

## Opportunities in Somali Companies

- Growing sectors offer new careers
- Entry-level to executive positions
- Diverse skill sets needed
- Competitive compensation
        `,
        category: 'success-stories',
        companyName: 'HireHub',
        companyLogo: 'H',
        author: user._id,
        authorName: user.name,
        authorRole: 'Business Analyst',
        authorAvatar: user.name?.charAt(0) || 'U',
        tags: ['Success Stories', 'Somalia', 'Business'],
        featured: false,
        readTime: 6
      }
    ];

    // Combine all posts
    const allPosts = [...blogPosts, ...additionalPosts];

    // Insert posts
    let createdCount = 0;
    for (const postData of allPosts) {
      try {
        // Check if post already exists by title
        const existing = await BlogPost.findOne({ title: postData.title });
        if (!existing) {
          await BlogPost.create(postData);
          createdCount++;
          console.log(`✅ Created post: "${postData.title}"`);
        } else {
          console.log(`⏭️ Post "${postData.title}" already exists`);
        }
      } catch (error) {
        console.error(`❌ Error creating post "${postData.title}":`, error.message);
      }
    }

    console.log(`\n🎉 Successfully created ${createdCount} blog posts!`);
    console.log(`📊 Total posts in database: ${await BlogPost.countDocuments()}`);
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding blog:', error);
    process.exit(1);
  }
};

seedBlog();