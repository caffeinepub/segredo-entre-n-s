import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { GameMode, IntensityLevel } from '../backend';
import type { Question, Dare } from '../backend';

export function useGetQuestions(mode: GameMode) {
  const { actor, isFetching } = useActor();
  return useQuery<Question[]>({
    queryKey: ['questions', mode],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuestions(mode);
    },
    enabled: !!actor && !isFetching,
    staleTime: Infinity,
  });
}

export function useGetCustomDares() {
  const { actor, isFetching } = useActor();
  return useQuery<Dare[]>({
    queryKey: ['customDares'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCustomDares();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCustomDare() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ text, intensity }: { text: string; intensity: IntensityLevel }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addCustomDare(text, intensity);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customDares'] });
    },
  });
}

export function useResetSession() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.resetSession();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gameState'] });
    },
  });
}
