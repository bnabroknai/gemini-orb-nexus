import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock AudioContext
class MockAudioContext {
  state = 'suspended';
  createBuffer = vi.fn().mockReturnValue({ getChannelData: vi.fn().mockReturnValue(new Float32Array(100)) });
  createBufferSource = vi.fn().mockReturnValue({
    buffer: null,
    connect: vi.fn(),
    start: vi.fn(),
  });
  destination = {};
  resume = vi.fn().mockImplementation(async () => { this.state = 'running'; });
  close = vi.fn().mockImplementation(async () => {});
}

(window as any).AudioContext = MockAudioContext;
(window as any).webkitAudioContext = MockAudioContext;

// Mock SpeechRecognition
(window as any).SpeechRecognition = vi.fn();
(window as any).webkitSpeechRecognition = vi.fn();
