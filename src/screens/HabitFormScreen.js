import { useState } from 'react';
import Button from '../components/Button';
import FormField from '../components/FormField';
import Screen from '../components/Screen';

// Add mode when no habit is passed, edit mode otherwise.
export default function HabitFormScreen({ navigation, route }) {
  const habit = route.params?.habit;
  const [name, setName] = useState(habit?.name ?? '');
  const [tinyVersion, setTinyVersion] = useState(habit?.tinyVersion ?? '');

  // TODO (database phase): validate, then insert, update or delete
  const save = () => navigation.goBack();
  const remove = () => navigation.goBack();

  return (
    <Screen edges={['bottom']}>
      <FormField label="Habit name" placeholder="e.g. Morning workout" value={name} onChangeText={setName} />
      <FormField
        label="Tiny version"
        placeholder="e.g. Do one pushup"
        hint="The two-minute version you can still do on a bad day."
        value={tinyVersion}
        onChangeText={setTinyVersion}
      />
      <Button title={habit ? 'Save changes' : 'Save habit'} onPress={save} />
      {habit ? <Button title="Delete habit" variant="danger" onPress={remove} /> : null}
    </Screen>
  );
}
