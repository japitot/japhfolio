# Carl Japhet | Personal Portfolio

This is a modern, 3D-animated personal portfolio built with Next.js, Tailwind CSS, GSAP, and Three.js.

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm or yarn

### Local Development

1. **Clone the repository** (after you push it to GitHub):
   ```bash
   git clone <your-repo-url>
   cd <repo-name>
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env.local` file in the root and add your Firebase configuration:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## 📦 Deployment

This project is configured for **Firebase App Hosting**. 

1. Push your code to a GitHub repository.
2. In the Firebase Console, go to **App Hosting**.
3. Connect your GitHub repository.
4. Firebase will automatically build and deploy your Next.js app whenever you push to your main branch.

## 🛠 Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + ShadCN UI
- **Animations**: GSAP + ScrollTrigger
- **3D Visuals**: Three.js
- **Backend**: Firebase Firestore (for Contact Form)
