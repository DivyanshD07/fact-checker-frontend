// Mirrors backend/app/schemas.py. Keep the two in step: the backend rejects fields this file does not know about.

export type Mode = "history" | "drift";

export interface StorySummary {
  slug: string;
  title: string;
  subtitle: string;
  era: string;
  steps: number;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface StoryDetail extends StorySummary {
  overview: string;
  quick_facts: QuickFact[];
}

export interface ChoiceView {
  id: string;
  label: string;
}

export interface NodeView {
  id: string;
  kind: string;
  mode: Mode;
  /** Shown on drift scenes: "What if, not history". */
  label: string | null;
  year_label: string;
  title: string;
  narrative: string;
  choices: ChoiceView[];
  step: number;
  total_steps: number;
}

export interface PlaythroughState {
  playthrough_id: string;
  story_slug: string;
  status: "in_progress" | "finished";
  node: NodeView | null;
}

export interface PickedView {
  choice_id: string;
  label: string;
  is_historical: boolean;
}

export interface SourceView {
  id: string;
  title: string;
  url: string;
  publisher: string;
}

export interface FactCheckView {
  what_happened: string;
  historians_disagree: string[];
  sources: SourceView[];
}

export type Verdict = "matches_history" | "differs_from_history";

export interface ChooseResult {
  picked: PickedView;
  verdict: Verdict | null;
  verdict_label: string | null;
  /** null on detour scenes: they never happened. */
  fact_check: FactCheckView | null;
  back_in_history: boolean;
  bridge: string | null;
  finished: boolean;
  next_node: NodeView | null;
}

export interface EndingView {
  id: string;
  title: string;
  ending_type: "historical" | "alternate";
  narrative: string;
  real_history: string | null;
}

export interface ScoreView {
  matched: number;
  total: number;
  percent: number;
}

export interface PickNode {
  id: string;
  year_label: string;
  title: string;
}

export interface PickSummary {
  node: PickNode;
  your_label: string;
  historical_label: string;
  matched: boolean;
  scored: boolean;
  verdict: Verdict | null;
}

export interface DetourSummary {
  from_node: PickNode;
  scenes: number;
  returned: boolean;
}

export interface FoundAt {
  year_label: string;
  title: string;
}

export interface OtherEnding {
  id: string;
  title: string;
  ending_type: "historical" | "alternate" | null;
  found_at: FoundAt | null;
}

export interface Summary {
  story_slug: string;
  ending: EndingView;
  score: ScoreView;
  picks: PickSummary[];
  detours: DetourSummary[];
  other_endings: OtherEnding[];
}
