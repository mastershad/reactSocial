import profileReducer, { addPostActionCreator, updateNewPostTextActionCreator } from './profile-reducer';
import dialogsReducer, { sendMessageCreator, updateNewMessageBodyCreator } from './dialogs-reducer';
import usersReducer, { followAC, unfollowAC, setUsersAC, setCurrentPageAC, setTotalUsersCountAC } from './users-reducer';

describe('profileReducer', () => {
  test('adds a new post using the current draft text', () => {
    const state = profileReducer(undefined, { type: 'INIT' });
    const withDraft = profileReducer(state, updateNewPostTextActionCreator('Hello world'));
    const withPost = profileReducer(withDraft, addPostActionCreator());

    expect(withPost.posts).toHaveLength(state.posts.length + 1);
    expect(withPost.posts[withPost.posts.length - 1].message).toBe('Hello world');
    expect(withPost.newPostText).toBe('');
  });

  test('updates the draft post text', () => {
    const state = profileReducer(undefined, { type: 'INIT' });
    const next = profileReducer(state, updateNewPostTextActionCreator('draft'));
    expect(next.newPostText).toBe('draft');
  });
});

describe('dialogsReducer', () => {
  test('sends a message using the current draft body', () => {
    const state = dialogsReducer(undefined, { type: 'INIT' });
    const withDraft = dialogsReducer(state, updateNewMessageBodyCreator('hey there'));
    const withMessage = dialogsReducer(withDraft, sendMessageCreator());

    expect(withMessage.messages).toHaveLength(state.messages.length + 1);
    expect(withMessage.messages[withMessage.messages.length - 1].message).toBe('hey there');
    expect(withMessage.newMessageBody).toBe('');
  });
});

describe('usersReducer', () => {
  const baseState = {
    users: [
      { id: 1, followed: false },
      { id: 2, followed: true },
    ],
    pageSize: 100,
    totalUsersCount: 0,
    currentPage: 1,
  };

  test('follows a user by id', () => {
    const next = usersReducer(baseState, followAC(1));
    expect(next.users.find(u => u.id === 1).followed).toBe(true);
    expect(next.users.find(u => u.id === 2).followed).toBe(true);
  });

  test('unfollows a user by id', () => {
    const next = usersReducer(baseState, unfollowAC(2));
    expect(next.users.find(u => u.id === 2).followed).toBe(false);
  });

  test('replaces the users list', () => {
    const users = [{ id: 3, followed: false }];
    const next = usersReducer(baseState, setUsersAC(users));
    expect(next.users).toEqual(users);
  });

  test('sets the current page and total count', () => {
    const withPage = usersReducer(baseState, setCurrentPageAC(3));
    expect(withPage.currentPage).toBe(3);

    const withCount = usersReducer(baseState, setTotalUsersCountAC(42));
    expect(withCount.totalUsersCount).toBe(42);
  });
});
