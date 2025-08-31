import { NextResponse } from 'next/server';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { extractKeywords } from '@/lib/nlp';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const caption = formData.get('caption');
    const userId = formData.get('userId');
    const fileType = file.type.startsWith('video') ? 'video' : 'image';

    if (!file || !caption || !userId) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const storageRef = ref(storage, `posts/${userId}/${Date.now()}-${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    const mediaUrl = await getDownloadURL(snapshot.ref);

    const keywords = extractKeywords(caption);

    const postData = {
      authorId: userId,
      caption,
      mediaUrl,
      type: fileType,
      keywords,
      createdAt: serverTimestamp(),
    };

    const docRef = await addDoc(collection(db, 'posts'), postData);

    return NextResponse.json({ message: 'Post created successfully', postId: docRef.id }, { status: 201 });

  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json({ error: 'Failed to create post.' }, { status: 500 });
  }
}