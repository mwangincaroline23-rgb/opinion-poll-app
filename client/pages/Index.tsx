import { useState } from "react";
import { Plus, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CreatePollModal } from "@/components/CreatePollModal";
import { cn } from "@/lib/utils";

interface Poll {
  id: string;
  title: string;
  options: {
    id: string;
    text: string;
    votes: number;
  }[];
  userVoted?: boolean;
  userVotedFor?: string;
}

export default function Index() {
  const [polls, setPolls] = useState<Poll[]>([
    {
      id: "1",
      title: "What's your favorite programming language?",
      options: [
        { id: "a", text: "JavaScript", votes: 45 },
        { id: "b", text: "Python", votes: 38 },
        { id: "c", text: "TypeScript", votes: 52 },
        { id: "d", text: "Rust", votes: 25 },
      ],
    },
    {
      id: "2",
      title: "How do you prefer to work?",
      options: [
        { id: "a", text: "Remote", votes: 67 },
        { id: "b", text: "Office", votes: 23 },
        { id: "c", text: "Hybrid", votes: 48 },
      ],
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  const handleVote = (pollId: string, optionId: string) => {
    setPolls((prevPolls) =>
      prevPolls.map((poll) => {
        if (poll.id === pollId) {
          return {
            ...poll,
            userVoted: true,
            userVotedFor: optionId,
            options: poll.options.map((option) =>
              option.id === optionId
                ? { ...option, votes: option.votes + 1 }
                : option,
            ),
          };
        }
        return poll;
      }),
    );
  };

  const handleCreatePoll = (title: string, options: string[]) => {
    const newPoll: Poll = {
      id: String(Date.now()),
      title,
      options: options.map((text, idx) => ({
        id: String(idx),
        text,
        votes: 0,
      })),
    };
    setPolls((prev) => [newPoll, ...prev]);
    setShowModal(false);
  };

  const getTotalVotes = (poll: Poll) => {
    return poll.options.reduce((sum, option) => sum + option.votes, 0);
  };

  const getPercentage = (votes: number, total: number) => {
    if (total === 0) return 0;
    return Math.round((votes / total) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Opinion Polls</h1>
              <p className="text-lg opacity-90">
                Share your thoughts and see what others think
              </p>
            </div>
            <TrendingUp size={40} className="opacity-80" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Create Button */}
        <div className="mb-8 flex justify-end">
          <Button
            onClick={() => setShowModal(true)}
            className="bg-primary hover:bg-primary/90 text-white gap-2"
            size="lg"
          >
            <Plus size={20} />
            Create Poll
          </Button>
        </div>

        {/* Polls Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {polls.map((poll) => {
            const totalVotes = getTotalVotes(poll);
            const hasVoted = poll.userVoted;

            return (
              <div
                key={poll.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Poll Header */}
                <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {poll.title}
                  </h2>
                  <p className="text-sm text-gray-600 mt-2">
                    {totalVotes} {totalVotes === 1 ? "vote" : "votes"}
                  </p>
                </div>

                {/* Poll Options */}
                <div className="p-6 space-y-3">
                  {poll.options.map((option) => {
                    const percentage = getPercentage(option.votes, totalVotes);
                    const isSelected =
                      hasVoted && poll.userVotedFor === option.id;

                    return (
                      <div key={option.id}>
                        <button
                          onClick={() =>
                            !hasVoted && handleVote(poll.id, option.id)
                          }
                          disabled={hasVoted}
                          className={cn(
                            "w-full text-left p-3 rounded-lg border-2 transition-all",
                            hasVoted
                              ? "cursor-default"
                              : "cursor-pointer hover:border-primary",
                            isSelected
                              ? "border-primary bg-primary/5"
                              : "border-gray-200",
                            !hasVoted && "hover:bg-gray-50",
                          )}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span
                              className={cn(
                                "font-medium",
                                isSelected && "text-primary",
                              )}
                            >
                              {option.text}
                            </span>
                            <span className="text-sm font-semibold text-gray-600">
                              {percentage}%
                            </span>
                          </div>

                          {/* Progress Bar */}
                          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div
                              className={cn(
                                "h-full rounded-full transition-all duration-300",
                                isSelected
                                  ? "bg-gradient-to-r from-primary to-secondary"
                                  : "bg-gradient-to-r from-gray-300 to-gray-400",
                              )}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Vote Status */}
                {hasVoted && (
                  <div className="px-6 pb-6">
                    <p className="text-sm text-primary font-medium text-center">
                      ✓ You voted for this poll
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {polls.length === 0 && (
          <div className="text-center py-16">
            <TrendingUp size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg mb-4">
              No polls yet. Be the first to create one!
            </p>
            <Button onClick={() => setShowModal(true)} className="gap-2">
              <Plus size={20} />
              Create First Poll
            </Button>
          </div>
        )}
      </div>

      {/* Create Poll Modal */}
      <CreatePollModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onCreatePoll={handleCreatePoll}
      />
    </div>
  );
}
