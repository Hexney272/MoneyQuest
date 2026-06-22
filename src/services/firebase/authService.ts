import auth from '@react-native-firebase/auth';

export const firebaseAuthService = {
  async register(email: string, password: string) {
    const userCredential = await auth().createUserWithEmailAndPassword(email, password);
    return userCredential.user;
  },

  async login(email: string, password: string) {
    const userCredential = await auth().signInWithEmailAndPassword(email, password);
    return userCredential.user;
  },

  async signOut() {
    await auth().signOut();
  },

  async resetPassword(email: string) {
    await auth().sendPasswordResetEmail(email);
  },

  getCurrentUser() {
    return auth().currentUser;
  },

  onAuthStateChanged(callback: (user: any) => void) {
    return auth().onAuthStateChanged(callback);
  },

  async updateProfile(displayName: string) {
    const user = auth().currentUser;
    if (user) {
      await user.updateProfile({ displayName });
    }
  },

  async deleteAccount() {
    const user = auth().currentUser;
    if (user) {
      await user.delete();
    }
  },
};
