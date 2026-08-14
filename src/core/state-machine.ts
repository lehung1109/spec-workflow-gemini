import { SDDStage, SDDState, STAGES } from '../types/index.js';

export interface TransitionOptions {
  strict?: boolean;
}

export class StateMachine {
  public getNextStage(current: SDDStage): SDDStage | null {
    const currentIndex = STAGES.indexOf(current);
    if (currentIndex === -1 || currentIndex === STAGES.length - 1) {
      return null;
    }
    return STAGES[currentIndex + 1];
  }

  public getPreviousStage(current: SDDStage): SDDStage | null {
    const currentIndex = STAGES.indexOf(current);
    if (currentIndex <= 0) {
      return null;
    }
    return STAGES[currentIndex - 1];
  }

  public canTransition(current: SDDStage, target: SDDStage, strict = true): boolean {
    const currentIndex = STAGES.indexOf(current);
    const targetIndex = STAGES.indexOf(target);

    if (currentIndex === -1 || targetIndex === -1) {
      return false;
    }

    if (strict) {
      // Strict: can only move forward 1 step or move backward to redo
      return targetIndex === currentIndex + 1 || targetIndex < currentIndex;
    }

    return true;
  }

  public transition(state: SDDState, target: SDDStage, options: TransitionOptions = { strict: true }): SDDState {
    const strict = options.strict ?? true;
    if (!this.canTransition(state.stage, target, strict)) {
      throw new Error(`Cannot skip stage: cannot transition from ${state.stage} to ${target} in strict mode.`);
    }

    return {
      ...state,
      stage: target,
      lastUpdated: new Date().toISOString(),
    };
  }
}
