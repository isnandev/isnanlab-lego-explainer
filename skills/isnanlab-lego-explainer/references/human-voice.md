# Human Voice

Adapted from the supplied `human-voice` skill for Isnanlab's narrated explainers and character dialogue. Use this alongside [voiceover and TTS](voiceover-and-tts.md). When the brief calls for an actual human performance, use an authorized recording or ask for one.

## Write for the ear

- Say the script aloud in the target language. Use the expressions and sentence lengths the speaker would naturally use. Give each sentence one main thought and let key details land after a pause. Preserve the explainer's factual meaning and the user's intended register.
- Give each line a purpose in the scene, such as noticing, reacting, reassuring, or explaining. Change delivery when the speaker's intent changes. Keep performance direction and phonetic spellings separate from the captions.
- Audition neighboring beats together. For Indonesian, test an ordinary line alongside an acronym or technical term. An ABS example is “Dahannya pas di depan. Ardi langsung injak rem.” Then transition into the explanation with slower, clear emphasis on the term pronounced “a be es.”

## Direct the take

- **Gemini TTS.** Give concise direction for the narrator's intent, energy, and pace, using the model's documented style interface. Keep the transcript verbatim. Try a direction such as “Casual Indonesian narration. Let the first sentence land, then make the response quick and contained.” Audition the result for leaked directions before generating the full track. [Gemini speech generation](https://aistudio.google.com/docs/speech-generation).
- **ElevenLabs.** Use brief bracketed delivery cues only on a model that supports audio tags. On models without tags, use phrasing and punctuation. If the selected model offers stability controls, compare a natural setting against a more expressive one. If expression causes delivery or pronunciation to drift, use the more stable take for that line. [Audio tag support](https://elevenlabs.io/docs/help-center/product/core-capabilities/text-to-speech/how-do-audio-tags-work-with-eleven-v3-and-v4) · [Text-to-speech guide](https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech).
- **Local or plain-text TTS.** Let word choice, sentence breaks, and punctuation carry the delivery. Adjust supported rate controls against a short audition. Put pauses into the audio edit if the engine rushes transitions.
- **Dialogue generated with the video.** Give each clip one short turn that fits the shot. Describe the same speaker, voice, and visual identity across clips. Write the stage direction separately from the spoken quotation. Keep the spoken track clear so music and subtitles can be added in the edit.

## Edit for continuity

1. Save one numbered clip per dialogue turn or narration beat, labeled by speaker. Keep linked thoughts in one take when splitting would break the rhythm. Carry neighboring words or scene context into regenerations when the model supports it. Replace the weak take and listen to both adjacent joins.
2. Trim excess silence at clip boundaries and preserve breaths and first or last consonants. Use shorter pauses within one thought and a longer pause for a change of thought, realization, or punchline. If a slow take still needs retiming after a regeneration, audition a small pitch-preserving tempo change and remeasure the cues.
3. Listen at normal playback speed before mixing and again against the final scene. Reject regular pauses that make every sentence sound identical, exaggerated emphasis that conflicts with the scene, stray breaths, accent drift, and unnatural joins. If you cannot listen to the sample, share it for an audition and identify the listening check as pending.
