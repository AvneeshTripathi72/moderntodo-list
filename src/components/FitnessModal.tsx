import React, { useMemo, useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ThemePalette } from '../constants/theme';
import { AppIcon } from './AppIcon';

interface FitnessModalProps {
  theme: ThemePalette;
  onClose?: () => void;
}

interface WorkoutItem {
  id: string;
  title: string;
  duration: string;
  done: boolean;
}

interface GymExercise {
  id: string;
  name: string;
  sets: string;
  weight: string;
  done: boolean;
}

interface GymDayPlan {
  key: string;
  dayShort: string;
  dateNum: string;
  focus: string;
  exercises: GymExercise[];
}

const INITIAL_WORKOUTS: WorkoutItem[] = [
  { id: 'w1', title: 'Morning Walk', duration: '20 min', done: true },
  { id: 'w2', title: 'Full-Body Stretch', duration: '10 min', done: false },
  { id: 'w3', title: 'Core & Strength', duration: '25 min', done: false },
  { id: 'w4', title: 'Evening Run', duration: '15 min', done: false },
];

const INITIAL_GYM_DAYS: GymDayPlan[] = [
  {
    key: 'd-2',
    dayShort: 'Sat',
    dateNum: '26',
    focus: 'Leg Day',
    exercises: [
      { id: 'g1', name: 'Barbell Squat', sets: '4 × 8', weight: '70 kg', done: true },
      { id: 'g2', name: 'Leg Press', sets: '3 × 12', weight: '110 kg', done: true },
      { id: 'g3', name: 'Walking Lunges', sets: '3 × 14', weight: '20 kg', done: true },
    ],
  },
  {
    key: 'd-1',
    dayShort: 'Sun',
    dateNum: '27',
    focus: 'Active Recovery',
    exercises: [
      { id: 'g4', name: 'Incline Walk', sets: '1 × 25m', weight: 'BW', done: true },
      { id: 'g5', name: 'Mobility Flow', sets: '2 × 10m', weight: 'BW', done: false },
    ],
  },
  {
    key: 'd0',
    dayShort: 'Today',
    dateNum: '28',
    focus: 'Push Day (Chest & Shoulders)',
    exercises: [
      { id: 'g6', name: 'Bench Press', sets: '4 × 10', weight: '60 kg', done: true },
      { id: 'g7', name: 'Overhead Press', sets: '3 × 10', weight: '35 kg', done: false },
      { id: 'g8', name: 'Incline Dumbbell Press', sets: '3 × 12', weight: '20 kg', done: false },
      { id: 'g9', name: 'Tricep Rope Pushdown', sets: '3 × 15', weight: '25 kg', done: false },
    ],
  },
  {
    key: 'd1',
    dayShort: 'Tue',
    dateNum: '29',
    focus: 'Pull Day (Back & Biceps)',
    exercises: [
      { id: 'g10', name: 'Lat Pulldown', sets: '4 × 10', weight: '50 kg', done: false },
      { id: 'g11', name: 'Seated Cable Row', sets: '3 × 12', weight: '45 kg', done: false },
      { id: 'g12', name: 'Barbell Bicep Curl', sets: '3 × 12', weight: '25 kg', done: false },
    ],
  },
  {
    key: 'd2',
    dayShort: 'Wed',
    dateNum: '30',
    focus: 'Arms & Core',
    exercises: [
      { id: 'g13', name: 'Hammer Curls', sets: '3 × 12', weight: '15 kg', done: false },
      { id: 'g14', name: 'Skull Crushers', sets: '3 × 12', weight: '22 kg', done: false },
      { id: 'g15', name: 'Hanging Leg Raises', sets: '3 × 15', weight: 'BW', done: false },
    ],
  },
];

export function FitnessModal({ theme, onClose }: FitnessModalProps) {
  const [section, setSection] = useState<'daily' | 'gym'>('daily');
  const [steps, setSteps] = useState(6420);
  const [water, setWater] = useState(5);
  const [workouts, setWorkouts] = useState<WorkoutItem[]>(INITIAL_WORKOUTS);
  const [gymDays, setGymDays] = useState<GymDayPlan[]>(INITIAL_GYM_DAYS);
  const [selectedDateKey, setSelectedDateKey] = useState('d0');

  const stepGoal = 10000;
  const waterGoal = 8;
  const stepPercent = Math.min(100, Math.round((steps / stepGoal) * 100));
  const calories = Math.round(steps * 0.042);
  const completedWorkouts = workouts.filter(w => w.done).length;

  const activeGymDay = useMemo(
    () => gymDays.find(d => d.key === selectedDateKey) ?? gymDays[0],
    [gymDays, selectedDateKey],
  );
  const gymDoneCount = activeGymDay.exercises.filter(e => e.done).length;

  const toggleWorkout = (id: string) => {
    setWorkouts(prev =>
      prev.map(item => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  };

  const toggleExercise = (exerciseId: string) => {
    setGymDays(prev =>
      prev.map(day =>
        day.key === selectedDateKey
          ? {
              ...day,
              exercises: day.exercises.map(ex =>
                ex.id === exerciseId ? { ...ex, done: !ex.done } : ex,
              ),
            }
          : day,
      ),
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
          Fitness
        </Text>
        {onClose ? (
          <Pressable
            onPress={onClose}
            accessibilityLabel="Close fitness"
            style={[
              styles.closeBtn,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <AppIcon name="close" size={16} color={theme.textPrimary} />
          </Pressable>
        ) : null}
      </View>

      {/* Daily / Gym Segment Toggle */}
      <View
        style={[
          styles.segmentWrap,
          { backgroundColor: theme.surfaceMuted, borderColor: theme.border },
        ]}
      >
        <Pressable
          onPress={() => setSection('daily')}
          style={[
            styles.segmentTab,
            section === 'daily' && { backgroundColor: theme.surface },
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color:
                  section === 'daily' ? theme.textPrimary : theme.textSecondary,
              },
            ]}
          >
            Daily Activity
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setSection('gym')}
          style={[
            styles.segmentTab,
            section === 'gym' && { backgroundColor: theme.surface },
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color:
                  section === 'gym' ? theme.textPrimary : theme.textSecondary,
              },
            ]}
          >
            Gym Log
          </Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {section === 'daily' ? (
          <>
            {/* Daily Steps Hero Card */}
            <View
              style={[
                styles.heroCard,
                { backgroundColor: theme.accent, shadowColor: theme.accent },
              ]}
            >
              <View pointerEvents="none" style={styles.orbTop} />
              <View pointerEvents="none" style={styles.orbBottom} />

              <View style={styles.heroTopRow}>
                <View>
                  <Text style={styles.heroEyebrow}>DAILY STEPS</Text>
                  <Text style={styles.heroSteps}>
                    {steps.toLocaleString()}
                    <Text style={styles.heroGoal}>
                      {' '}
                      / {stepGoal.toLocaleString()}
                    </Text>
                  </Text>
                </View>
                <View style={styles.percentPill}>
                  <Text style={styles.percentText}>{stepPercent}%</Text>
                </View>
              </View>

              <View style={styles.track}>
                <View style={[styles.fill, { width: `${stepPercent}%` }]} />
              </View>

              <View style={styles.quickRow}>
                <Pressable
                  onPress={() => setSteps(prev => prev + 500)}
                  style={styles.quickBtn}
                >
                  <AppIcon name="plus" size={14} color="#FFFFFF" />
                  <Text style={styles.quickBtnText}>500 Steps</Text>
                </Pressable>
                <Pressable
                  onPress={() => setWater(prev => Math.min(16, prev + 1))}
                  style={styles.quickBtn}
                >
                  <AppIcon name="plus" size={14} color="#FFFFFF" />
                  <Text style={styles.quickBtnText}>1 Glass Water</Text>
                </Pressable>
              </View>
            </View>

            {/* Metrics Grid */}
            <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
              TODAY&apos;S METRICS
            </Text>
            <View style={styles.metricsGrid}>
              <View
                style={[
                  styles.metricCard,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}
              >
                <Text style={[styles.metricVal, { color: theme.textPrimary }]}>
                  {water}/{waterGoal}
                </Text>
                <Text
                  style={[styles.metricLbl, { color: theme.textSecondary }]}
                >
                  Water Glasses
                </Text>
              </View>
              <View
                style={[
                  styles.metricCard,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}
              >
                <Text style={[styles.metricVal, { color: theme.accent }]}>
                  {calories}
                </Text>
                <Text
                  style={[styles.metricLbl, { color: theme.textSecondary }]}
                >
                  Calories (kcal)
                </Text>
              </View>
              <View
                style={[
                  styles.metricCard,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}
              >
                <Text style={[styles.metricVal, { color: theme.success }]}>
                  {completedWorkouts}/{workouts.length}
                </Text>
                <Text
                  style={[styles.metricLbl, { color: theme.textSecondary }]}
                >
                  Workouts Done
                </Text>
              </View>
              <View
                style={[
                  styles.metricCard,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}
              >
                <Text style={[styles.metricVal, { color: theme.textPrimary }]}>
                  7.5h
                </Text>
                <Text
                  style={[styles.metricLbl, { color: theme.textSecondary }]}
                >
                  Sleep Target
                </Text>
              </View>
            </View>

            {/* Daily Workouts Checklist */}
            <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
              DAILY ROUTINE
            </Text>
            <View
              style={[
                styles.listCard,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              {workouts.map((item, idx) => (
                <View key={item.id}>
                  <Pressable
                    onPress={() => toggleWorkout(item.id)}
                    style={styles.workoutRow}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        {
                          borderColor: item.done
                            ? theme.success
                            : theme.textMuted,
                          backgroundColor: item.done
                            ? theme.success
                            : 'transparent',
                        },
                      ]}
                    >
                      {item.done ? (
                        <AppIcon name="check" size={13} color="#FFFFFF" />
                      ) : null}
                    </View>
                    <View style={styles.workoutText}>
                      <Text
                        style={[
                          styles.workoutTitle,
                          {
                            color: item.done
                              ? theme.textMuted
                              : theme.textPrimary,
                            textDecorationLine: item.done
                              ? 'line-through'
                              : 'none',
                          },
                        ]}
                      >
                        {item.title}
                      </Text>
                      <Text
                        style={[
                          styles.workoutSub,
                          { color: theme.textSecondary },
                        ]}
                      >
                        {item.duration}
                      </Text>
                    </View>
                  </Pressable>
                  {idx < workouts.length - 1 ? (
                    <View
                      style={[
                        styles.divider,
                        { backgroundColor: theme.border },
                      ]}
                    />
                  ) : null}
                </View>
              ))}
            </View>
          </>
        ) : (
          <>
            {/* Date-wise Strip */}
            <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
              SELECT DATE
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.dateRow}
            >
              {gymDays.map(day => {
                const selected = day.key === selectedDateKey;
                return (
                  <Pressable
                    key={day.key}
                    onPress={() => setSelectedDateKey(day.key)}
                    style={[
                      styles.datePill,
                      {
                        backgroundColor: selected
                          ? theme.accent
                          : theme.surface,
                        borderColor: selected ? theme.accent : theme.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.dateDay,
                        {
                          color: selected
                            ? 'rgba(255,255,255,0.85)'
                            : theme.textMuted,
                        },
                      ]}
                    >
                      {day.dayShort}
                    </Text>
                    <Text
                      style={[
                        styles.dateNum,
                        { color: selected ? '#FFFFFF' : theme.textPrimary },
                      ]}
                    >
                      {day.dateNum}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {/* Gym Focus Hero Card */}
            <View
              style={[
                styles.heroCard,
                { backgroundColor: theme.accent, shadowColor: theme.accent },
              ]}
            >
              <View pointerEvents="none" style={styles.orbTop} />
              <View style={styles.heroTopRow}>
                <View style={styles.focusBlock}>
                  <Text style={styles.heroEyebrow}>
                    {activeGymDay.dayShort.toUpperCase()} · DEC{' '}
                    {activeGymDay.dateNum}
                  </Text>
                  <Text style={styles.focusTitle}>{activeGymDay.focus}</Text>
                </View>
                <View style={styles.percentPill}>
                  <Text style={styles.percentText}>
                    {gymDoneCount}/{activeGymDay.exercises.length}
                  </Text>
                </View>
              </View>
            </View>

            {/* Exercises List */}
            <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
              EXERCISES ({activeGymDay.exercises.length})
            </Text>
            <View
              style={[
                styles.listCard,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              {activeGymDay.exercises.map((ex, idx) => (
                <View key={ex.id}>
                  <Pressable
                    onPress={() => toggleExercise(ex.id)}
                    style={styles.workoutRow}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        {
                          borderColor: ex.done ? theme.success : theme.textMuted,
                          backgroundColor: ex.done
                            ? theme.success
                            : 'transparent',
                        },
                      ]}
                    >
                      {ex.done ? (
                        <AppIcon name="check" size={13} color="#FFFFFF" />
                      ) : null}
                    </View>
                    <View style={styles.workoutText}>
                      <Text
                        style={[
                          styles.workoutTitle,
                          {
                            color: ex.done
                              ? theme.textMuted
                              : theme.textPrimary,
                            textDecorationLine: ex.done
                              ? 'line-through'
                              : 'none',
                          },
                        ]}
                      >
                        {ex.name}
                      </Text>
                      <Text
                        style={[
                          styles.workoutSub,
                          { color: theme.textSecondary },
                        ]}
                      >
                        {ex.sets}  ·  {ex.weight}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.weightBadge,
                        { backgroundColor: theme.accentSoft },
                      ]}
                    >
                      <Text
                        style={[styles.weightText, { color: theme.accent }]}
                      >
                        {ex.weight}
                      </Text>
                    </View>
                  </Pressable>
                  {idx < activeGymDay.exercises.length - 1 ? (
                    <View
                      style={[
                        styles.divider,
                        { backgroundColor: theme.border },
                      ]}
                    />
                  ) : null}
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 58 : 26,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentWrap: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 4,
    borderRadius: 14,
    borderWidth: 1,
  },
  segmentTab: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  dateRow: {
    gap: 10,
    paddingBottom: 16,
  },
  datePill: {
    width: 62,
    paddingVertical: 12,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
  },
  dateDay: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  dateNum: {
    fontSize: 18,
    fontWeight: '800',
  },
  heroCard: {
    borderRadius: 26,
    padding: 20,
    overflow: 'hidden',
    marginBottom: 22,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.24,
    shadowRadius: 18,
    elevation: 6,
  },
  orbTop: {
    position: 'absolute',
    top: -45,
    right: -35,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
  },
  orbBottom: {
    position: 'absolute',
    bottom: -55,
    left: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  focusBlock: {
    flex: 1,
    paddingRight: 10,
  },
  focusTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  heroEyebrow: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  heroSteps: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },
  heroGoal: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.78)',
  },
  percentPill: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  percentText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  track: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 999,
    overflow: 'hidden',
    marginTop: 14,
    marginBottom: 14,
  },
  fill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
  },
  quickRow: {
    flexDirection: 'row',
    gap: 10,
  },
  quickBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  quickBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 10,
    marginLeft: 4,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 22,
  },
  metricCard: {
    width: '48%',
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
  },
  metricVal: {
    fontSize: 22,
    fontWeight: '800',
  },
  metricLbl: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 3,
  },
  listCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  workoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  workoutText: {
    flex: 1,
  },
  workoutTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  workoutSub: {
    fontSize: 12,
    marginTop: 2,
  },
  weightBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  weightText: {
    fontSize: 11,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginHorizontal: 16,
  },
});
