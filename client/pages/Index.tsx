import { useState } from "react";
import { Plus, TrendingUp, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import CreatePollModal from "@/components/CreatePollModal";

interface PollOption {
  id: string;
  text: string;
  votes: number;
}

interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  totalVotes: number;
  userVote?: string;
  createdAt: Date;
}

const SAMPLE_POLLS: Poll[] = [
  {
    id: "1",
    question: "What's your preferred programming language?",
    options: [
      { id: "a", text: "TypeScript", votes: 284 },
      { id: "b", text: "Python", votes: 156 },
      { id: "c", text: "Go", votes: 98 },
      { id: "d", text: "Rust", votes: 132 },
    ],
    totalVotes: 670,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "2",
    question: "Best time for a developer standup?",
    options: [
      { id: "a", text: "9:00 AM", votes: 142 },
      { id: "b", text: "10:00 AM", votes: 267 },
      { id: "c", text: "2:00 PM", votes: 89 },
      { id: "d", text: "4:00 PM", votes: 45 },
    ],
    totalVotes: 543,
    userVote: "b",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: "3",
    question: "Remote work or office?",
    options: [
      { id: "a", text: "100% Remote", votes: 512 },
      { id: "b", text: "Hybrid", votes: 234 },
      { id: "c", text: "Office", votes: 89 },
    ],
    totalVotes: 835,
    userVote: "a",
    createdAt: new Date(),
  },
  {
    id: "4",
    question: "Favorite frontend framework?",
    options: [
      { id: "a", text: "React", votes: 421 },
      { id: "b", text: "Vue", votes: 198 },
      { id: "c", text: "Angular", votes: 67 },
      { id: "d", text: "Svelte", votes: 156 },
    ],
    totalVotes: 842,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
];

function PollCard({ poll, onVote }: { poll: Poll; onVote: (pollId: string, optionId: string) => void }) {
  const maxVotes = Math.max(...poll.options.map((o) => o.votes));

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex-1 pr-4">{poll.question}</h3>
        <span className="flex items-center gap-1 text-sm text-gray-500 whitespace-nowrap">
          <TrendingUp className="w-4 h-4" />
          {poll.totalVotes}
        </span>
      </div>

      <div className="space-y-3">
        {poll.options.map((option) => {
          const percentage = poll.totalVotes > 0 ? (option.votes / poll.totalVotes) * 100 : 0;
          const isUserVote = poll.userVote === option.id;

          return (
            <button
              key={option.id}
              onClick={() => onVote(poll.id, option.id)}
              className="w-full text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="relative h-10 bg-gray-100 rounded-lg overflow-hidden group-hover:bg-gray-150 transition-colors">
                    <div
                      className={cn(
                        "h-full rounded-lg transition-all duration-300 flex items-center justify-between px-3",
                        isUserVote ? "bg-gradient-to-r from-purple-500 to-purple-600" : "bg-gradient-to-r from-blue-400 to-blue-500"
                      )}
                      style={{ width: `${Math.max(percentage, 5)}%` }}
                    >
                      {percentage > 15 && <span className="text-sm font-semibold text-white">{Math.round(percentage)}%</span>}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className={cn("text-sm font-medium", isUserVote ? "text-purple-600" : "text-gray-700")}>
                      {option.text}
                      {isUserVote && <span className="ml-2 inline-block px-2 py-0.5 bg-purple-100 text-purple-700 text-xs font-semibold rounded">Your vote</span>}
                    </span>
                    <span className="text-xs text-gray-500">{option.votes} votes</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 text-xs text-gray-500">
        Created {formatDate(poll.createdAt)}
      </div>
    </div>
  );
}

function formatDate(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor(diff / (1000 * 60));

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days === 1) return "yesterday";
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
}

export default function Index() {
  const [polls, setPolls] = useState<Poll[]>(SAMPLE_POLLS);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const handleVote = (pollId: string, optionId: string) => {
    setPolls(
      polls.map((poll) => {
        if (poll.id === pollId) {
          const updatedOptions = poll.options.map((option) => {
            if (option.id === optionId) {
              return { ...option, votes: option.votes + (poll.userVote === optionId ? 0 : 1) };
            }
            if (poll.userVote === option.id) {
              return { ...option, votes: Math.max(0, option.votes - 1) };
            }
            return option;
          });

          return {
            ...poll,
            userVote: optionId,
            totalVotes: updatedOptions.reduce((sum, opt) => sum + opt.votes, 0),
            options: updatedOptions,
          };
        }
        return poll;
      })
    );
  };

  const handleCreatePoll = (question: string, options: string[]) => {
    const newPoll: Poll = {
      id: String(polls.length + 1),
      question,
      options: options.map((text, i) => ({
        id: String.fromCharCode(97 + i),
        text,
        votes: 0,
      })),
      totalVotes: 0,
      createdAt: new Date(),
    };

    setPolls([newPoll, ...polls]);
    setShowCreateModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <CreatePollModal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} onCreate={handleCreatePoll} />

      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-6 sm:py-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 12h18M3 6h18M3 18h18M9 9v6M15 9v6" />
                  </svg>
                </div>
                <h1 className="text-3xl font-bold text-gray-900">OpinionPoll</h1>
              </div>
              <p className="text-gray-600 text-sm">Real-time opinions from the community</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold rounded-xl transition-all hover:shadow-lg active:scale-95"
            >
              <Plus className="w-5 h-5" />
              Create Poll
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8 sm:py-12">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-3xl font-bold text-gray-900">{polls.length}</div>
            <p className="text-gray-600 text-sm mt-1">Active Polls</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-3xl font-bold text-gray-900">{polls.reduce((sum, p) => sum + p.totalVotes, 0).toLocaleString()}</div>
            <p className="text-gray-600 text-sm mt-1">Total Votes</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-3xl font-bold text-gray-900">{polls.filter((p) => p.userVote).length}</div>
            <p className="text-gray-600 text-sm mt-1">You've Voted</p>
          </div>
        </div>

        {/* Polls Grid */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            Trending Polls
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {polls.map((poll) => (
              <PollCard key={poll.id} poll={poll} onVote={handleVote} />
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl border border-purple-200 p-8 sm:p-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Have a question?</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">Create a new poll and gather opinions from our community</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold rounded-xl transition-all hover:shadow-lg active:scale-95"
            >
              <Plus className="w-5 h-5" />
              Start a Poll
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
