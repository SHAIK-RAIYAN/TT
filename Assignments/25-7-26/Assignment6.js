async function* issueTickets(count) {
  for (let i = 1; i <= count; i++) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    yield `Ticket #${i} issued`;
  }
}

async function consumeTickets() {
  for await (const ticket of issueTickets(4)) {
    console.log(ticket);
  }
}

consumeTickets();

async function manualNext() {
  const generator = issueTickets(4);

  const first = await generator.next();
  console.log(first);

  const second = await generator.next();
  console.log(second);
}

manualNext();
