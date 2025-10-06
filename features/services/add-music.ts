import { v2 as cloudinary } from 'cloudinary';
import { NextRequest, NextResponse } from 'next/server';

const uploadMusic = async (req: NextRequest) => {
  try {
    const data = req.body;
    const audioFile = 'f';
    if (!audioFile) throw new Error('Audio file is required');

    const audioUpload = await cloudinary.uploader.upload(audioFile.path, {
      resource_type: 'raw',
    });
    const musicData = {
      title: data!.title,
      artist: data!.artist,
      audioUrl: audioUpload.secure_url,
    };

    // const newMusic = new musicModel(musicData);
    // await newMusic.save();

    return NextResponse.json({
      success: true,
      message: 'Music uploaded successfully',
      data: musicData,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message });
  }
};

export { uploadMusic };
