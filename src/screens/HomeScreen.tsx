
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { TaskContext } from '../context/TaskContext';
import { AuthContext } from '../context/AuthContext';
import { useContext, useMemo, useState } from 'react';

export default function HomeScreen() {
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState<'All' | 'Completed' | 'Pending'>('All');
  const [sortBy, setSortBy] = useState<'Newest' | 'Oldest'>('Newest');

  const taskContext = useContext(TaskContext);
  const { logout } = useContext(AuthContext);

  if (!taskContext) {
    throw new Error('TaskContext must be used within TaskProvider');
  }

  const { tasks, addTask, toggleTask, deleteTask } = taskContext;

  const processedTasks = useMemo(() => {
    const filteredTasks = tasks.filter(task => {
      if (filter === 'Completed') return task.completed;
      if (filter === 'Pending') return !task.completed;
      return true;
    });

    return [...filteredTasks].sort((a, b) =>
      sortBy === 'Newest'
        ? b.createdAt - a.createdAt
        : a.createdAt - b.createdAt
    );
  }, [tasks, filter, sortBy]);

  const handleAddTask = () => {
    if (!title.trim()) return;

    addTask({
      id: Date.now().toString(),
      title,
      description: '',
      dateTime: new Date().toISOString(),
      deadline: new Date().toISOString(),
      priority: 'Medium',
      completed: false,
      createdAt: Date.now(),
    });

    setTitle('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>My Tasks</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        placeholder="Enter task title..."
        placeholderTextColor="#94A3B8"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TouchableOpacity style={styles.addBtn} onPress={handleAddTask}>
        <Text style={styles.btnText}>Add Task</Text>
      </TouchableOpacity>

      {/* FILTER */}
      <View style={styles.row}>
        {['All', 'Completed', 'Pending'].map(item => (
          <TouchableOpacity
            key={item}
            style={[
              styles.pill,
              filter === item && styles.activePill,
            ]}
            onPress={() => setFilter(item as any)}
          >
            <Text style={styles.pillText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* SORT */}
      <View style={styles.row}>
        {['Newest', 'Oldest'].map(item => (
          <TouchableOpacity
            key={item}
            style={[
              styles.pill,
              sortBy === item && styles.activePill,
            ]}
            onPress={() => setSortBy(item as any)}
          >
            <Text style={styles.pillText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {processedTasks.length === 0 ? (
        <Text style={styles.emptyText}>No tasks yet 🚀</Text>
      ) : (
        <FlatList
          data={processedTasks}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text
                style={[
                  styles.taskTitle,
                  item.completed && styles.completed,
                ]}
                onPress={() => toggleTask(item.id)}
              >
                {item.title}
              </Text>

              <Text style={styles.meta}>
                {new Date(item.createdAt).toLocaleString()}
              </Text>

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteTask(item.id)}
              >
                <Text style={styles.btnText}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
  },
  logoutBtn: {
    backgroundColor: '#EF4444',
    padding: 8,
    borderRadius: 8,
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#1E293B',
    padding: 15,
    borderRadius: 12,
    marginVertical: 15,
    color: '#fff',
  },
  addBtn: {
    backgroundColor: '#3B82F6',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  pill: {
    backgroundColor: '#334155',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  activePill: {
    backgroundColor: '#3B82F6',
  },
  pillText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#1E293B',
    padding: 15,
    borderRadius: 15,
    marginVertical: 8,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },
  meta: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 5,
  },
  deleteBtn: {
    backgroundColor: '#EF4444',
    padding: 8,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#94A3B8',
  },
});
