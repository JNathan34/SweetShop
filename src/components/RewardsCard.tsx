import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Gift, Star } from "lucide-react";

interface RewardsCardProps {
  stamps: number;
  totalSpent: number;
}

export function RewardsCard({ stamps, totalSpent }: RewardsCardProps) {
  const maxStamps = 10;
  const nextRewardAt = Math.ceil(stamps / maxStamps) * maxStamps;
  const stampsToNextReward = nextRewardAt - stamps;

  const getRewardText = () => {
    if (stamps >= 30) return "Elite Sweet Tooth! 🏆";
    if (stamps >= 20) return "Super Sweet Collector! 🌟";
    if (stamps >= 10) return "Free Premium Chocolate Box! 🎁";
    return `${stampsToNextReward} stamps to next reward!`;
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-2 border-primary/30">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Gift className="w-6 h-6 text-primary" />
          <h3 className="text-primary">Rewards Card</h3>
        </div>
        <Badge className="bg-secondary text-secondary-foreground">
          {stamps} Stamps
        </Badge>
      </div>

      <div className="mb-4">
        <div className="grid grid-cols-5 gap-3 mb-3">
          {Array.from({ length: maxStamps }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`aspect-square rounded-lg flex items-center justify-center border-2 ${
                i < stamps % maxStamps || stamps >= maxStamps
                  ? "bg-primary border-primary"
                  : "bg-muted border-border"
              }`}
            >
              {(i < stamps % maxStamps || stamps >= maxStamps) && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <Star className="w-5 h-5 text-primary-foreground fill-primary-foreground" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="bg-background/50 rounded-lg p-3 text-center">
          <p className="text-muted-foreground mb-1">
            {getRewardText()}
          </p>
          <p className="text-primary">
            Total Spent: ${totalSpent.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="text-center">
        <p className="text-muted-foreground">
          Earn 1 stamp for every $10 spent! 🍬
        </p>
      </div>
    </Card>
  );
}
