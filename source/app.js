import React from 'react';
import { render, Box, Text } from 'ink';
import { Select } from '@inkjs/ui';
import {Spinner} from '@inkjs/ui';
import {ProgressBar} from '@inkjs/ui';

const App = () => {
  return (
    <Box flexDirection="column" padding={1} borderStyle="round" borderColor="green">
      {/* <Text bold color="magenta">Generating the response.</Text> */}
      <Text bold color="magenta">Pick your city (Ink UI demo)</Text>
      <Select
        options={[
          { label: 'Chennai 🌴', value: 'chennai' },
          { label: 'Mumbai 🏙️', value: 'mumbai' },
          { label: 'Bangalore 🚀', value: 'bangalore' }
        ]}
        onChange={(value) => {
          console.log(`You picked: ${value}`);
        }}
      />
      {/* <Spinner type="dots" color="cyan" label='Loading'/> */}
        {/* <ProgressBar /> */}
    </Box>
  );
};


render(<App />);